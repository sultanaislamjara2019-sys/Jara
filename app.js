import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-analytics.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile,
  reload,
  signOut,
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBBAVFiwc7rGiuBLReK9dfRfvQVEJdpGTo",
  authDomain: "sultana-61ee6.firebaseapp.com",
  projectId: "sultana-61ee6",
  storageBucket: "sultana-61ee6.firebasestorage.app",
  messagingSenderId: "391549056511",
  appId: "1:391549056511:web:a94fa807451d2fbf1923ca",
  measurementId: "G-V7HZKNMFX9",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

isSupported()
  .then((ok) => {
    if (ok) getAnalytics(app);
  })
  .catch(() => {});

// Product Catalog
const FREE_DELIVERY_THRESHOLD = 3000;
const DELIVERY_FEE = 100;

const products = [
  {
    id: "tote-olive",
    category: "leather",
    catLabel: { en: "Leather Goods", bn: "লেদার" },
    name: { en: "Atelier Leather Tote", bn: "অ্যাটেলিয়ার লেদার টোট" },
    price: 4850,
    image: "./assets/product-tote.jpg",
    description: {
      en: "Structured everyday tote crafted from pebbled full-grain leather with rolled handles and an interior laptop sleeve.",
      bn: "প্রিমিয়াম ফুল-গ্রেইন লেদার দিয়ে তৈরি স্ট্রাকচার্ড টোট ব্যাগ—অফিস ও দৈনন্দিন ব্যবহারের জন্য উপযুক্ত।",
    },
    variants: ["Charcoal Olive", "Espresso", "Black"],
  },
  {
    id: "wallet-slim",
    category: "leather",
    catLabel: { en: "Leather Goods", bn: "লেদার" },
    name: { en: "Hand-Stitched Bifold Wallet", bn: "হ্যান্ড-স্টিচড লেদার ওয়ালেট" },
    price: 1650,
    image: "./assets/product-wallet.jpg",
    description: {
      en: "Compact bifold wallet with six card slots and a flat bill pocket, saddle-stitched by hand with waxed thread.",
      bn: "হাতে সেলাই করা কমপ্যাক্ট লেদার ওয়ালেট—৬টি কার্ড স্লট ও ক্যাশ পকেটসহ।",
    },
    variants: ["Obsidian Black", "Dark Walnut"],
  },
  {
    id: "perfume-amber",
    category: "fragrance",
    catLabel: { en: "Fragrance", bn: "সুগন্ধি" },
    name: { en: "No. 04 Amber & Vetiver EDP", bn: "নং ০৪ অ্যাম্বার ও ভেটিভার পারফিউম" },
    price: 2950,
    image: "./assets/product-perfume.jpg",
    description: {
      en: "Warm bergamot opening layered over dry cedar, soft amber resin, and smoky Haitian vetiver. Long-lasting eau de parfum.",
      bn: "বার্গামট, সিডারউড ও অ্যাম্বারের সমন্বয়ে তৈরি দীর্ঘস্থায়ী প্রিমিয়াম পারফিউম।",
    },
    variants: ["50 ml", "100 ml"],
  },
  {
    id: "diffuser-cedar",
    category: "fragrance",
    catLabel: { en: "Fragrance", bn: "সুগন্ধি" },
    name: { en: "Smoked Cedar Reed Diffuser", bn: "স্মোকড সিডার রিড ডিফিউজার" },
    price: 1850,
    image: "./assets/product-diffuser.jpg",
    description: {
      en: "Frosted smoked-glass vessel filled with botanical oil and eight black fiber reeds for quiet, continuous scent up to 12 weeks.",
      bn: "ঘরের পরিবেশ সতেজ রাখতে প্রাকৃতিক অয়েলসহ ফ্রস্টেড গ্লাস রিড ডিফিউজার।",
    },
    variants: ["Cedar & Fig", "White Tea"],
  },
  {
    id: "vase-chalk",
    category: "home",
    catLabel: { en: "Home & Living", bn: "হোম ডেকর" },
    name: { en: "Sculpted Stoneware Vase", bn: "স্কাল্পটেড সিরামিক ফুলদানি" },
    price: 2200,
    image: "./assets/product-vase.jpg",
    description: {
      en: "Hand-formed matte chalk-white ceramic vessel with subtle organic curves. Waterproof interior for fresh or dried stems.",
      bn: "হাতে তৈরি ম্যাট সাদা সিরামিক ফুলদানি—তাজা বা শুকনো ফুল সাজানোর জন্য দারুণ।",
    },
    variants: ["Chalk White (24 cm)", "Warm Stone (28 cm)"],
  },
  {
    id: "desk-set",
    category: "home",
    catLabel: { en: "Home & Living", bn: "হোম ডেকর" },
    name: { en: "Linen Study Essentials Set", bn: "লিনেন স্টাডি এসেনশিয়াল সেট" },
    price: 1450,
    image: "./assets/hero.jpg",
    description: {
      en: "Curated pairing of a lay-flat linen journal and matte stoneware espresso cup for focused morning routines.",
      bn: "প্রতিদিনের কাজের জন্য লিনেন নোটবুক ও সিরামিক কফি কাপের মিনিমালিস্ট সেট।",
    },
    variants: ["Sand & White", "Slate & White"],
  },
];

// Translation dictionary
const i18n = {
  en: {
    promo: "Free delivery across Bangladesh on orders over ৳3,000 · Cash on Delivery available",
    navShop: "Shop",
    navCategories: "Collections",
    navStory: "Story",
    navContact: "Contact",
    signIn: "Sign In",
    bag: "Bag",
    heroKicker: "Autumn–Winter Collection · Dhaka",
    heroTitle: "Quiet objects crafted for daily living",
    heroSubtitle:
      "Full-grain leather essentials, small-batch eau de parfum, and hand-finished ceramics designed to last.",
    heroShopBtn: "Shop Collection",
    heroAccountBtn: "Member Account",
    shopHeading: "Featured Collection",
    shopSubheading: "Six considered pieces in leather, fragrance, and stoneware.",
    searchPlaceholder: "Search products...",
    catAll: "All Pieces",
    catLeather: "Leather Goods",
    catFragrance: "Fragrance",
    catHome: "Home & Living",
    addToBag: "Add to Bag",
    addedToast: "Added to bag",
    emptyProducts: "No products matched your search. Try another keyword or category.",
    storyKicker: "Our Approach",
    storyTitle: "Made with patience, delivered with care",
    storyBody:
      "Every Sultana item is produced in small batches using honest materials—vegetable-tanned leather, fine botanical oils, and raw stoneware clay. Orders are inspected and packed in Dhaka with nationwide Cash on Delivery.",
    promise1Title: "Cash on Delivery",
    promise1Body: "Pay in cash upon arrival anywhere in Bangladesh.",
    promise2Title: "Free Delivery over ৳3,000",
    promise2Body: "Standard flat rate ৳100 for smaller orders.",
    promise3Title: "7-Day Easy Exchange",
    promise3Body: "Unused pieces in original packaging can be exchanged hassle-free.",
    footerTagline: "Everyday leather goods, fine fragrances, and handcrafted ceramics.",
    drawerTitle: "Your Bag",
    bagEmptyText: "Your shopping bag is empty.",
    continueShopBtn: "Browse Collection",
    lblSubtotal: "Subtotal",
    lblDelivery: "Delivery",
    free: "Free",
    lblTotal: "Total",
    checkoutBtn: "Proceed to Checkout",
    freeShipUnlocked: "You unlocked free delivery!",
    freeShipRemaining: (amt) => `Add ৳${amt.toLocaleString()} more for free delivery`,
    selectOption: "Select option",
    stockNote: "In stock · Dispatches from Dhaka in 24–48 hours",
    checkoutTitle: "Checkout",
    checkoutSubtitle: "Complete your delivery information below. Cash on Delivery is available nationwide.",
    checkoutAuthHint: "Want to save this order to your account?",
    lblCoName: "Full name",
    lblCoPhone: "Phone number",
    lblCoEmail: "Email (optional)",
    lblCoCity: "City / District",
    lblCoAddress: "Full delivery address",
    lblPayment: "Payment method",
    payCod: "Cash on Delivery",
    payBkash: "bKash (on confirmation)",
    placeOrderBtn: "Place Order",
    orderConfirmedLabel: "Order Confirmed",
    orderConfirmedTitle: "Thank you for your order",
    doneOrderBtn: "Continue Shopping",
    missingCheckout: "Please enter your name, phone number, and delivery address.",
    authModalTitle: "Account",
    authModalSub: "Sign in with Firebase Authentication to manage your profile and view order history.",
    atabSignin: "Sign In",
    atabSignup: "Register",
    atabReset: "Reset",
    lblAuthName: "Full name",
    lblAuthEmail: "Email address",
    lblAuthPassword: "Password",
    show: "Show",
    hide: "Hide",
    authSubmitSignin: "Sign In",
    authSubmitSignup: "Create Account",
    authSubmitReset: "Send Reset Link",
    orText: "or",
    googleBtnText: "Continue with Google",
    acctMemberLabel: "Member Account",
    signOut: "Sign Out",
    verified: "Email verified",
    unverified: "Email not verified",
    verifyEmail: "Verify Email",
    refresh: "Refresh",
    save: "Save",
    ordersHeading: "Order History",
    ordersEmpty: "You haven't placed any orders yet.",
    remove: "Remove",
    resetSent: "Password reset link sent. Check your inbox.",
    verifySent: "Verification email sent. Open the link then click Refresh.",
    nameSaved: "Profile name updated.",
  },
  bn: {
    promo: "৳৩,০০০+ অর্ডারে সারা বাংলাদেশে ফ্রি ডেলিভারি · ক্যাশ অন ডেলিভারি সুবিধা",
    navShop: "শপ",
    navCategories: "কালেকশন",
    navStory: "আমাদের গল্প",
    navContact: "যোগাযোগ",
    signIn: "সাইন ইন",
    bag: "ব্যাগ",
    heroKicker: "নতুন কালেকশন · ঢাকা",
    heroTitle: "প্রতিদিনের জীবনের জন্য পরিচ্ছন্ন ও আভিজাত্যপূর্ণ পণ্য",
    heroSubtitle:
      "প্রিমিয়াম লেদার ব্যাগ, দীর্ঘস্থায়ী পারফিউম এবং হাতে তৈরি সিরামিক হোম ডেকর—সরাসরি আপনার দরজায়।",
    heroShopBtn: "কালেকশন দেখুন",
    heroAccountBtn: "মেম্বার অ্যাকাউন্ট",
    shopHeading: "ফিচার্ড কালেকশন",
    shopSubheading: "লেদার, সুগন্ধি ও হোম ডেকরের বাছাইকৃত ৬টি পণ্য।",
    searchPlaceholder: "পণ্য খুঁজুন...",
    catAll: "সবগুলো",
    catLeather: "লেদার",
    catFragrance: "সুগন্ধি",
    catHome: "হোম ডেকর",
    addToBag: "ব্যাগে যোগ করুন",
    addedToast: "ব্যাগে যোগ করা হয়েছে",
    emptyProducts: "আপনার সার্চের সাথে মিল রেখে কোনো পণ্য পাওয়া যায়নি।",
    storyKicker: "আমাদের মান",
    storyTitle: "যত্নে তৈরি, নিরাপদে ডেলিভারি",
    storyBody:
      "আমাদের প্রতিটি পণ্য খাঁটি উপাদান দিয়ে সীমিত সংখ্যায় তৈরি করা হয়। ঢাকা থেকে যাচাই করে সারা দেশে ক্যাশ অন ডেলিভারিতে পাঠানো হয়।",
    promise1Title: "ক্যাশ অন ডেলিভারি",
    promise1Body: "সারা বাংলাদেশে পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।",
    promise2Title: "৳৩,০০০+ অর্ডারে ফ্রি ডেলিভারি",
    promise2Body: "এর কম অর্ডারে ডেলিভারি চার্জ মাত্র ৳১০০।",
    promise3Title: "৭ দিনের সহজ এক্সচেঞ্জ",
    promise3Body: "অব্যবহৃত পণ্য ৭ দিনের মধ্যে সহজে পরিবর্তন করতে পারবেন।",
    footerTagline: "প্রিমিয়াম লেদার, সুগন্ধি ও হাতে তৈরি সিরামিক স্টোর।",
    drawerTitle: "আপনার ব্যাগ",
    bagEmptyText: "আপনার ব্যাগ এখনো খালি।",
    continueShopBtn: "শপিং চালিয়ে যান",
    lblSubtotal: "সাবটোটাল",
    lblDelivery: "ডেলিভারি",
    free: "ফ্রি",
    lblTotal: "মোট",
    checkoutBtn: "চেকআউট করুন",
    freeShipUnlocked: "আপনি ফ্রি ডেলিভারি পেয়েছেন!",
    freeShipRemaining: (amt) => `ফ্রি ডেলিভারির জন্য আরও ৳${amt.toLocaleString()} যোগ করুন`,
    selectOption: "অপশন বেছে নিন",
    stockNote: "স্টকে আছে · ২৪–৪৮ ঘণ্টার মধ্যে ঢাকা থেকে ডিসপ্যাচ",
    checkoutTitle: "চেকআউট",
    checkoutSubtitle: "নিচের ডেলিভারি তথ্য পূরণ করুন। সারা দেশে ক্যাশ অন ডেলিভারি চালু আছে।",
    checkoutAuthHint: "অর্ডার হিস্ট্রি সংরক্ষণ করতে চান?",
    lblCoName: "পূর্ণ নাম",
    lblCoPhone: "মোবাইল নম্বর",
    lblCoEmail: "ইমেইল (ঐচ্ছিক)",
    lblCoCity: "শহর / জেলা",
    lblCoAddress: "সম্পূর্ণ ঠিকানা",
    lblPayment: "পেমেন্ট পদ্ধতি",
    payCod: "ক্যাশ অন ডেলিভারি",
    payBkash: "বিকাশ (অর্ডার কনফার্মেশনের পর)",
    placeOrderBtn: "অর্ডার কনফার্ম করুন",
    orderConfirmedLabel: "অর্ডার কনফার্মড",
    orderConfirmedTitle: "অর্ডার করার জন্য ধন্যবাদ",
    doneOrderBtn: "শপিং চালিয়ে যান",
    missingCheckout: "নাম, মোবাইল নম্বর এবং ঠিকানা সঠিকভাবে লিখুন।",
    authModalTitle: "অ্যাকাউন্ট",
    authModalSub: "প্রোফাইল ও অর্ডার হিস্ট্রি দেখতে Firebase Authentication দিয়ে সাইন ইন করুন।",
    atabSignin: "সাইন ইন",
    atabSignup: "রেজিস্টার",
    atabReset: "রিসেট",
    lblAuthName: "পূর্ণ নাম",
    lblAuthEmail: "ইমেইল ঠিকানা",
    lblAuthPassword: "পাসওয়ার্ড",
    show: "দেখুন",
    hide: "লুকান",
    authSubmitSignin: "সাইন ইন করুন",
    authSubmitSignup: "অ্যাকাউন্ট খুলুন",
    authSubmitReset: "রিসেট লিংক পাঠান",
    orText: "অথবা",
    googleBtnText: "Google দিয়ে চালিয়ে যান",
    acctMemberLabel: "মেম্বার অ্যাকাউন্ট",
    signOut: "সাইন আউট",
    verified: "ইমেইল ভেরিফায়েড",
    unverified: "ইমেইল ভেরিফাই হয়নি",
    verifyEmail: "ইমেইল ভেরিফাই",
    refresh: "রিফ্রেশ",
    save: "সংরক্ষণ",
    ordersHeading: "অর্ডার হিস্ট্রি",
    ordersEmpty: "আপনার এখনো কোনো অর্ডার নেই।",
    remove: "মুছুন",
    resetSent: "রিসেট লিংক আপনার ইমেইলে পাঠানো হয়েছে।",
    verifySent: "ভেরিফিকেশন ইমেইল পাঠানো হয়েছে। লিংকে ক্লিক করে রিফ্রেশ করুন।",
    nameSaved: "নাম সফলভাবে আপডেট হয়েছে।",
  },
};

// State
const $ = (id) => document.getElementById(id);
let lang = localStorage.getItem("sultana_lang") === "bn" ? "bn" : "en";
let selectedCategory = "all";
let searchQuery = "";
let authMode = "signin";
let pwVisible = false;
let currentProduct = null;
let selectedVariant = "";
let pdpQty = 1;
let cart = loadCart();

function loadCart() {
  try {
    const raw = localStorage.getItem("sultana_cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("sultana_cart", JSON.stringify(cart));
  } catch {
    // Ignore storage quota errors
  }
}

function getOrdersKey(uid) {
  return "sultana_orders_" + (uid || "guest");
}

function loadOrders(uid) {
  try {
    const raw = localStorage.getItem(getOrdersKey(uid));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOrders(uid, orders) {
  try {
    localStorage.setItem(getOrdersKey(uid), JSON.stringify(orders));
  } catch {
    // Ignore storage errors
  }
}

function formatPrice(amount) {
  return "৳" + amount.toLocaleString("en-US");
}

let toastTimer = null;
function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

function showAlert(el, msg, type = "error") {
  el.textContent = msg;
  el.className = "alert " + type;
  el.classList.remove("hidden");
}

function clearAlert(el) {
  el.textContent = "";
  el.classList.add("hidden");
}

function formatAuthError(err) {
  const code = err && err.code ? String(err.code) : "";
  const host = window.location.hostname || "sultanaislamjara2019-sys.github.io";
  const en = {
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/email-already-in-use": "An account already exists with this email.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/popup-closed-by-user": "Sign-in popup was closed.",
    "auth/popup-blocked": "Popup blocked by browser. Please allow popups.",
    "auth/unauthorized-domain": `Add "${host}" in Firebase Console → Authentication → Settings → Authorized domains.`,
    "auth/operation-not-allowed": "Enable this sign-in method in Firebase Console → Authentication → Sign-in method.",
  };
  const bn = {
    "auth/invalid-email": "সঠিক ইমেইল ঠিকানা লিখুন।",
    "auth/invalid-credential": "ইমেইল অথবা পাসওয়ার্ড ভুল।",
    "auth/email-already-in-use": "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে।",
    "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth/popup-closed-by-user": "সাইন-ইন উইন্ডো বন্ধ করা হয়েছে।",
    "auth/popup-blocked": "ব্রাউজার পপ-আপ ব্লক করেছে।",
    "auth/unauthorized-domain": `Firebase Console → Authentication → Settings → Authorized domains-এ "${host}" যোগ করুন।`,
    "auth/operation-not-allowed": "Firebase Console থেকে এই সাইন-ইন পদ্ধতি চালু করুন।",
  };
  const table = lang === "bn" ? bn : en;
  if (code && table[code]) return table[code];
  return (err && err.message ? err.message : "Something went wrong.").replace(/^Firebase:\s*/i, "");
}

// Render Products
function renderProducts() {
  const grid = $("productGrid");
  const t = i18n[lang];
  const q = searchQuery.trim().toLowerCase();

  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === "all" || p.category === selectedCategory;
    const matchSearch =
      !q ||
      p.name.en.toLowerCase().includes(q) ||
      p.name.bn.toLowerCase().includes(q) ||
      p.catLabel.en.toLowerCase().includes(q) ||
      p.description.en.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  grid.innerHTML = "";
  $("emptyProductsMsg").classList.toggle("hidden", filtered.length > 0);

  filtered.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const imgBtn = document.createElement("button");
    imgBtn.type = "button";
    imgBtn.className = "product-img-btn";
    imgBtn.setAttribute("aria-label", p.name[lang]);
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name[lang];
    img.setAttribute("referrerpolicy", "no-referrer");
    imgBtn.appendChild(img);
    imgBtn.addEventListener("click", () => openProductModal(p));

    const body = document.createElement("div");
    body.className = "product-body";

    const cat = document.createElement("p");
    cat.className = "product-cat";
    cat.textContent = p.catLabel[lang];

    const nameBtn = document.createElement("button");
    nameBtn.type = "button";
    nameBtn.className = "product-name";
    nameBtn.textContent = p.name[lang];
    nameBtn.addEventListener("click", () => openProductModal(p));

    const foot = document.createElement("div");
    foot.className = "product-foot";

    const price = document.createElement("span");
    price.className = "product-price tabular";
    price.textContent = formatPrice(p.price);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-btn";
    addBtn.textContent = t.addToBag;
    addBtn.addEventListener("click", () => {
      addToCart(p, p.variants[0], 1);
      showToast(`${p.name[lang]} — ${t.addedToast}`);
    });

    foot.appendChild(price);
    foot.appendChild(addBtn);
    body.appendChild(cat);
    body.appendChild(nameBtn);
    body.appendChild(foot);
    card.appendChild(imgBtn);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

// Product Modal
function openProductModal(product) {
  currentProduct = product;
  selectedVariant = product.variants[0];
  pdpQty = 1;

  $("pmImg").src = product.image;
  $("pmImg").alt = product.name[lang];
  $("pmCategory").textContent = product.catLabel[lang];
  $("pmTitle").textContent = product.name[lang];
  $("pmPrice").textContent = formatPrice(product.price);
  $("pmDesc").textContent = product.description[lang];
  $("pmQtyVal").textContent = "1";

  const vList = $("pmVariantList");
  vList.innerHTML = "";
  product.variants.forEach((v) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "variant-btn" + (v === selectedVariant ? " active" : "");
    btn.textContent = v;
    btn.addEventListener("click", () => {
      selectedVariant = v;
      vList.querySelectorAll(".variant-btn").forEach((el) => {
        el.classList.toggle("active", el.textContent === selectedVariant);
      });
    });
    vList.appendChild(btn);
  });

  $("productModal").classList.remove("hidden");
}

function closeProductModal() {
  $("productModal").classList.add("hidden");
}

// Shopping Cart Logic
function addToCart(product, variant, qty) {
  const existing = cart.find((item) => item.id === product.id && item.variant === variant);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      variant,
      qty,
    });
  }
  saveCart();
  updateCartUI();
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  cart.forEach((item) => {
    const p = products.find((prod) => prod.id === item.id);
    if (!p) return;
    count += item.qty;
    subtotal += p.price * item.qty;
  });
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  return { count, subtotal, delivery, total };
}

function updateCartUI() {
  const t = i18n[lang];
  const { count, subtotal, delivery, total } = getCartTotals();

  $("bagCount").textContent = String(count);

  const itemsWrap = $("bagItemsWrap");
  itemsWrap.innerHTML = "";

  const isEmpty = count === 0;
  $("bagEmptyState").classList.toggle("hidden", !isEmpty);
  $("bagFooter").classList.toggle("hidden", isEmpty);
  $("freeShipNote").classList.toggle("hidden", isEmpty);

  if (!isEmpty) {
    const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
    $("freeShipNote").textContent =
      remaining <= 0 ? t.freeShipUnlocked : t.freeShipRemaining(remaining);
  }

  cart.forEach((item, index) => {
    const p = products.find((prod) => prod.id === item.id);
    if (!p) return;

    const row = document.createElement("div");
    row.className = "bag-item";

    const imgWrap = document.createElement("div");
    imgWrap.className = "bag-item-img";
    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name[lang];
    imgWrap.appendChild(img);

    const details = document.createElement("div");

    const top = document.createElement("div");
    top.className = "bag-item-top";
    const title = document.createElement("p");
    title.className = "bag-item-title";
    title.textContent = p.name[lang];
    const linePrice = document.createElement("span");
    linePrice.className = "mono";
    linePrice.textContent = formatPrice(p.price * item.qty);
    top.appendChild(title);
    top.appendChild(linePrice);

    const variant = document.createElement("p");
    variant.className = "bag-item-variant";
    variant.textContent = item.variant;

    const controls = document.createElement("div");
    controls.className = "bag-item-controls";

    const stepper = document.createElement("div");
    stepper.className = "mini-stepper";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.textContent = "−";
    minus.addEventListener("click", () => {
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        cart.splice(index, 1);
      }
      saveCart();
      updateCartUI();
    });
    const qtyText = document.createElement("span");
    qtyText.className = "tabular";
    qtyText.textContent = String(item.qty);
    const plus = document.createElement("button");
    plus.type = "button";
    plus.textContent = "+";
    plus.addEventListener("click", () => {
      item.qty += 1;
      saveCart();
      updateCartUI();
    });
    stepper.appendChild(minus);
    stepper.appendChild(qtyText);
    stepper.appendChild(plus);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-link";
    removeBtn.textContent = t.remove;
    removeBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      saveCart();
      updateCartUI();
    });

    controls.appendChild(stepper);
    controls.appendChild(removeBtn);

    details.appendChild(top);
    details.appendChild(variant);
    details.appendChild(controls);

    row.appendChild(imgWrap);
    row.appendChild(details);
    itemsWrap.appendChild(row);
  });

  $("bagSubtotal").textContent = formatPrice(subtotal);
  $("bagDelivery").textContent = delivery === 0 ? t.free : formatPrice(delivery);
  $("bagTotal").textContent = formatPrice(total);
}

function openBag() {
  updateCartUI();
  $("bagBackdrop").classList.remove("hidden");
  $("bagDrawer").classList.remove("hidden");
  $("bagDrawer").setAttribute("aria-hidden", "false");
}

function closeBag() {
  $("bagBackdrop").classList.add("hidden");
  $("bagDrawer").classList.add("hidden");
  $("bagDrawer").setAttribute("aria-hidden", "true");
}

// Checkout
function openCheckout() {
  const { count, total } = getCartTotals();
  if (count === 0) return;
  closeBag();
  clearAlert($("checkoutAlert"));
  $("checkoutFormView").classList.remove("hidden");
  $("orderSuccessView").classList.add("hidden");
  $("coItemsCount").textContent = `${count} ${lang === "bn" ? "টি পণ্য" : count === 1 ? "item" : "items"}`;
  $("coFinalTotal").textContent = formatPrice(total);

  if (auth.currentUser) {
    $("coName").value = $("coName").value || auth.currentUser.displayName || "";
    $("coEmail").value = $("coEmail").value || auth.currentUser.email || "";
    $("checkoutAuthHint").classList.add("hidden");
  } else {
    $("checkoutAuthHint").classList.remove("hidden");
  }

  $("checkoutModal").classList.remove("hidden");
}

function closeCheckout() {
  $("checkoutModal").classList.add("hidden");
}

// Auth Modal
function openAuthModal() {
  clearAlert($("authAlert"));
  clearAlert($("acctAlert"));
  $("authModal").classList.remove("hidden");
  if (auth.currentUser) {
    renderAccountPanel(auth.currentUser);
  }
}

function closeAuthModal() {
  $("authModal").classList.add("hidden");
}

function updateAuthModeUI() {
  const t = i18n[lang];
  document.querySelectorAll(".tab").forEach((btn) => {
    const active = btn.dataset.amode === authMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  $("authNameGroup").classList.toggle("hidden", authMode !== "signup");
  $("authPasswordGroup").classList.toggle("hidden", authMode === "reset");
  $("googleWrap").classList.toggle("hidden", authMode === "reset");
  if (authMode === "signin") $("authSubmitBtn").textContent = t.authSubmitSignin;
  else if (authMode === "signup") $("authSubmitBtn").textContent = t.authSubmitSignup;
  else $("authSubmitBtn").textContent = t.authSubmitReset;
}

function renderAccountPanel(user) {
  const t = i18n[lang];
  const display = user.displayName || (user.email ? user.email.split("@")[0] : "Member");
  $("accountBtn").textContent = display;
  $("acctWelcomeName").textContent = display;
  $("acctEmailText").textContent = user.email || "";
  $("acctNewName").value = user.displayName || "";
  $("acctVerifyText").textContent = user.emailVerified ? t.verified : t.unverified;
  $("acctSendVerifyBtn").classList.toggle("hidden", user.emailVerified);

  const orders = loadOrders(user.uid);
  const list = $("ordersList");
  list.innerHTML = "";
  $("ordersEmpty").classList.toggle("hidden", orders.length > 0);
  orders.forEach((order) => {
    const li = document.createElement("li");
    li.className = "order-card";

    const top = document.createElement("div");
    top.className = "order-card-top";
    const idSpan = document.createElement("span");
    idSpan.className = "mono";
    idSpan.textContent = "#" + order.id;
    const totalSpan = document.createElement("span");
    totalSpan.className = "mono";
    totalSpan.textContent = formatPrice(order.total);
    top.appendChild(idSpan);
    top.appendChild(totalSpan);

    const meta = document.createElement("p");
    meta.className = "muted";
    meta.textContent = `${order.date} · ${order.city} · ${order.payment}`;

    li.appendChild(top);
    li.appendChild(meta);
    list.appendChild(li);
  });
}

// Language Sync
function applyLanguage() {
  const t = i18n[lang];
  $("promoText").textContent = t.promo;
  $("navShop").textContent = t.navShop;
  $("navCategories").textContent = t.navCategories;
  $("navStory").textContent = t.navStory;
  $("navContact").textContent = t.navContact;
  $("bagLabel").textContent = t.bag;
  $("heroKicker").textContent = t.heroKicker;
  $("heroTitle").textContent = t.heroTitle;
  $("heroSubtitle").textContent = t.heroSubtitle;
  $("heroShopBtn").textContent = t.heroShopBtn;
  $("heroAccountBtn").textContent = t.heroAccountBtn;
  $("shopHeading").textContent = t.shopHeading;
  $("shopSubheading").textContent = t.shopSubheading;
  $("searchInput").placeholder = t.searchPlaceholder;
  $("catAll").textContent = t.catAll;
  $("catLeather").textContent = t.catLeather;
  $("catFragrance").textContent = t.catFragrance;
  $("catHome").textContent = t.catHome;
  $("emptyProductsMsg").textContent = t.emptyProducts;
  $("storyKicker").textContent = t.storyKicker;
  $("storyTitle").textContent = t.storyTitle;
  $("storyBody").textContent = t.storyBody;
  $("promise1Title").textContent = t.promise1Title;
  $("promise1Body").textContent = t.promise1Body;
  $("promise2Title").textContent = t.promise2Title;
  $("promise2Body").textContent = t.promise2Body;
  $("promise3Title").textContent = t.promise3Title;
  $("promise3Body").textContent = t.promise3Body;
  $("footerTagline").textContent = t.footerTagline;
  $("footShop").textContent = t.navShop;
  $("footStory").textContent = t.navStory;
  $("footAccountBtn").textContent = t.authModalTitle;
  $("footLangBtn").textContent = lang === "en" ? "বাংলা" : "English";
  $("drawerTitle").textContent = t.drawerTitle;
  $("bagEmptyText").textContent = t.bagEmptyText;
  $("continueShopBtn").textContent = t.continueShopBtn;
  $("lblSubtotal").textContent = t.lblSubtotal;
  $("lblDelivery").textContent = t.lblDelivery;
  $("lblTotal").textContent = t.lblTotal;
  $("checkoutBtn").textContent = t.checkoutBtn;
  $("pmVariantLabel").textContent = t.selectOption;
  $("pmAddBtn").textContent = t.addToBag;
  $("pmStockNote").textContent = t.stockNote;
  $("checkoutTitle").textContent = t.checkoutTitle;
  $("checkoutSubtitle").textContent = t.checkoutSubtitle;
  $("checkoutAuthHintText").textContent = t.checkoutAuthHint;
  $("checkoutSignInBtn").textContent = t.signIn;
  $("lblCoName").textContent = t.lblCoName;
  $("lblCoPhone").textContent = t.lblCoPhone;
  $("lblCoEmail").textContent = t.lblCoEmail;
  $("lblCoCity").textContent = t.lblCoCity;
  $("lblCoAddress").textContent = t.lblCoAddress;
  $("lblPayment").textContent = t.lblPayment;
  $("payCod").textContent = t.payCod;
  $("payBkash").textContent = t.payBkash;
  $("placeOrderBtn").textContent = t.placeOrderBtn;
  $("orderConfirmedLabel").textContent = t.orderConfirmedLabel;
  $("orderConfirmedTitle").textContent = t.orderConfirmedTitle;
  $("doneOrderBtn").textContent = t.doneOrderBtn;
  $("authModalTitle").textContent = t.authModalTitle;
  $("authModalSub").textContent = t.authModalSub;
  $("atabSignin").textContent = t.atabSignin;
  $("atabSignup").textContent = t.atabSignup;
  $("atabReset").textContent = t.atabReset;
  $("lblAuthName").textContent = t.lblAuthName;
  $("lblAuthEmail").textContent = t.lblAuthEmail;
  $("lblAuthPassword").textContent = t.lblAuthPassword;
  $("togglePwBtn").textContent = pwVisible ? t.hide : t.show;
  $("orText").textContent = t.orText;
  $("googleBtnText").textContent = t.googleBtnText;
  $("acctMemberLabel").textContent = t.acctMemberLabel;
  $("signOutBtn").textContent = t.signOut;
  $("acctSendVerifyBtn").textContent = t.verifyEmail;
  $("acctRefreshBtn").textContent = t.refresh;
  $("acctSaveNameBtn").textContent = t.save;
  $("ordersHeading").textContent = t.ordersHeading;
  $("ordersEmpty").textContent = t.ordersEmpty;

  $("langEnBtn").classList.toggle("active", lang === "en");
  $("langBnBtn").classList.toggle("active", lang === "bn");

  if (!auth.currentUser) {
    $("accountBtn").textContent = t.signIn;
  } else {
    renderAccountPanel(auth.currentUser);
  }

  updateAuthModeUI();
  renderProducts();
  updateCartUI();
}

function setLang(next) {
  lang = next;
  localStorage.setItem("sultana_lang", lang);
  applyLanguage();
}

// Event Bindings
$("closePromoBtn").addEventListener("click", () => $("promoBar").classList.add("hidden"));
$("langEnBtn").addEventListener("click", () => setLang("en"));
$("langBnBtn").addEventListener("click", () => setLang("bn"));
$("footLangBtn").addEventListener("click", () => setLang(lang === "en" ? "bn" : "en"));

$("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.querySelectorAll(".filter-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedCategory = btn.dataset.cat;
    document.querySelectorAll(".filter-tab").forEach((el) => {
      const active = el.dataset.cat === selectedCategory;
      el.classList.toggle("active", active);
      el.setAttribute("aria-selected", String(active));
    });
    renderProducts();
  });
});

// Product modal controls
$("closeProductModal").addEventListener("click", closeProductModal);
$("productModal").addEventListener("click", (e) => {
  if (e.target === $("productModal")) closeProductModal();
});
$("pmQtyMinus").addEventListener("click", () => {
  if (pdpQty > 1) {
    pdpQty -= 1;
    $("pmQtyVal").textContent = String(pdpQty);
  }
});
$("pmQtyPlus").addEventListener("click", () => {
  pdpQty += 1;
  $("pmQtyVal").textContent = String(pdpQty);
});
$("pmAddBtn").addEventListener("click", () => {
  if (!currentProduct) return;
  addToCart(currentProduct, selectedVariant, pdpQty);
  closeProductModal();
  openBag();
});

// Bag drawer controls
$("bagBtn").addEventListener("click", openBag);
$("closeBagBtn").addEventListener("click", closeBag);
$("bagBackdrop").addEventListener("click", closeBag);
$("continueShopBtn").addEventListener("click", closeBag);
$("checkoutBtn").addEventListener("click", openCheckout);

// Checkout controls
$("closeCheckoutBtn").addEventListener("click", closeCheckout);
$("checkoutModal").addEventListener("click", (e) => {
  if (e.target === $("checkoutModal")) closeCheckout();
});
$("checkoutSignInBtn").addEventListener("click", () => {
  closeCheckout();
  openAuthModal();
});
$("doneOrderBtn").addEventListener("click", closeCheckout);

$("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  clearAlert($("checkoutAlert"));
  const name = $("coName").value.trim();
  const phone = $("coPhone").value.trim();
  const address = $("coAddress").value.trim();
  const city = $("coCity").value;
  const payment = document.querySelector('input[name="payment"]:checked')?.value || "Cash on Delivery";

  if (!name || !phone || !address) {
    showAlert($("checkoutAlert"), i18n[lang].missingCheckout);
    return;
  }

  const { subtotal, delivery, total } = getCartTotals();
  const orderId = "SL-" + Math.floor(1000 + Math.random() * 9000);
  const dateStr = new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  const orderItems = cart
    .map((item) => {
      const p = products.find((prod) => prod.id === item.id);
      return p ? `${p.name[lang]} (${item.variant}) × ${item.qty}` : "";
    })
    .filter(Boolean);

  const uid = auth.currentUser ? auth.currentUser.uid : "guest";
  const orders = loadOrders(uid);
  orders.unshift({
    id: orderId,
    date: dateStr,
    total,
    subtotal,
    delivery,
    city,
    payment,
    name,
    phone,
    address,
    items: orderItems,
  });
  saveOrders(uid, orders);

  // Build receipt UI safely
  $("orderReceiptMeta").textContent = `#${orderId} · ${dateStr} · ${payment}`;
  const receipt = $("orderReceiptSummary");
  receipt.innerHTML = "";
  orderItems.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = line;
    receipt.appendChild(p);
  });
  const totalLine = document.createElement("p");
  const totalStrong = document.createElement("strong");
  totalStrong.textContent = `${i18n[lang].lblTotal}: ${formatPrice(total)}`;
  totalLine.appendChild(totalStrong);
  receipt.appendChild(totalLine);

  cart = [];
  saveCart();
  updateCartUI();
  $("checkoutFormView").classList.add("hidden");
  $("orderSuccessView").classList.remove("hidden");
});

// Auth Modal bindings
$("accountBtn").addEventListener("click", openAuthModal);
$("heroAccountBtn").addEventListener("click", openAuthModal);
$("footAccountBtn").addEventListener("click", openAuthModal);
$("closeAuthBtn").addEventListener("click", closeAuthModal);
$("authModal").addEventListener("click", (e) => {
  if (e.target === $("authModal")) closeAuthModal();
});

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    authMode = btn.dataset.amode;
    clearAlert($("authAlert"));
    updateAuthModeUI();
  });
});

$("togglePwBtn").addEventListener("click", () => {
  pwVisible = !pwVisible;
  $("authPassword").type = pwVisible ? "text" : "password";
  $("togglePwBtn").textContent = pwVisible ? i18n[lang].hide : i18n[lang].show;
});

$("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearAlert($("authAlert"));
  const email = $("authEmail").value.trim();
  const password = $("authPassword").value;
  const name = $("authName").value.trim();

  if (!email || (authMode !== "reset" && !password)) {
    showAlert($("authAlert"), formatAuthError({ code: "auth/invalid-email" }));
    return;
  }

  $("authSubmitBtn").disabled = true;
  try {
    if (authMode === "signin") {
      await signInWithEmailAndPassword(auth, email, password);
    } else if (authMode === "signup") {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) {
        await updateProfile(cred.user, { displayName: name });
      }
    } else {
      await sendPasswordResetEmail(auth, email);
      showAlert($("authAlert"), i18n[lang].resetSent, "success");
    }
  } catch (err) {
    showAlert($("authAlert"), formatAuthError(err));
  } finally {
    $("authSubmitBtn").disabled = false;
  }
});

$("googleBtn").addEventListener("click", async () => {
  clearAlert($("authAlert"));
  $("googleBtn").disabled = true;
  try {
    await signInWithPopup(auth, googleProvider);
  } catch (err) {
    showAlert($("authAlert"), formatAuthError(err));
  } finally {
    $("googleBtn").disabled = false;
  }
});

$("signOutBtn").addEventListener("click", () => signOut(auth));

$("acctSendVerifyBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  clearAlert($("acctAlert"));
  try {
    await sendEmailVerification(auth.currentUser);
    showAlert($("acctAlert"), i18n[lang].verifySent, "success");
  } catch (err) {
    showAlert($("acctAlert"), formatAuthError(err));
  }
});

$("acctRefreshBtn").addEventListener("click", async () => {
  if (!auth.currentUser) return;
  clearAlert($("acctAlert"));
  try {
    await reload(auth.currentUser);
    renderAccountPanel(auth.currentUser);
  } catch (err) {
    showAlert($("acctAlert"), formatAuthError(err));
  }
});

$("acctProfileForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!auth.currentUser) return;
  clearAlert($("acctAlert"));
  try {
    await updateProfile(auth.currentUser, { displayName: $("acctNewName").value.trim() });
    await reload(auth.currentUser);
    renderAccountPanel(auth.currentUser);
    showAlert($("acctAlert"), i18n[lang].nameSaved, "success");
  } catch (err) {
    showAlert($("acctAlert"), formatAuthError(err));
  }
});

// Close overlays with Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProductModal();
    closeBag();
    closeCheckout();
    closeAuthModal();
  }
});

// Real Firebase Auth Listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    $("signedOutPanel").classList.add("hidden");
    $("signedInPanel").classList.remove("hidden");
    renderAccountPanel(user);
  } else {
    $("signedInPanel").classList.add("hidden");
    $("signedOutPanel").classList.remove("hidden");
    $("accountBtn").textContent = i18n[lang].signIn;
  }
});

applyLanguage();
