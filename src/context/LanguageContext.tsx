"use client";

import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  useEffect,
  ReactNode,
} from "react";

type Language = "en" | "bn";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isBengali: boolean;
}

const STORAGE_KEY = "salobi-language";
const DEFAULT_LANGUAGE: Language = "bn";

type Listener = () => void;
const listeners = new Set<Listener>();

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notify() {
  listeners.forEach((listener) => listener());
}

function getLanguageSnapshot(): Language {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" || saved === "bn" ? saved : DEFAULT_LANGUAGE;
}

function getServerSnapshot(): Language {
  return DEFAULT_LANGUAGE;
}

function persistLanguage(lang: Language) {
  localStorage.setItem(STORAGE_KEY, lang);
  document.body.classList.toggle("bengali", lang === "bn");
  notify();
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.howItWorks": { en: "How It Works", bn: "কীভাবে কাজ করে" },
  "nav.forCustomers": { en: "For Customers", bn: "গ্রাহকদের জন্য" },
  "nav.forOwners": { en: "For Owners", bn: "মালিকদের জন্য" },
  "nav.pricing": { en: "Pricing", bn: "মূল্য" },
  "nav.about": { en: "About", bn: "আমাদের সম্পর্কে" },
  "nav.support": { en: "Support", bn: "সাপোর্ট" },
  "nav.faq": { en: "FAQ", bn: "প্রশ্নোত্তর" },
  "nav.login": { en: "Login", bn: "লগইন" },
  "nav.bookNow": { en: "Book Now", bn: "বুকিং করুন" },
  "nav.partnerWithUs": { en: "Partner With Us", bn: "আমাদের সাথে যুক্ত হন" },

  // Hero Section
  "hero.badge": { en: "First in Bangladesh", bn: "বাংলাদেশে এই প্রথম" },
  "hero.title": { en: "Book Salons, Parlors & Beauty Services", bn: "সেলুন, পার্লার ও বিউটি সেবা" },
  "hero.titleHighlight": { en: "All in One App", bn: "এক অ্যাপেই বুক করুন" },
  "hero.subtitle": {
    en: "Discover trusted salons near you, book instantly with bKash/Nagad/Rocket, shop beauty products, or request home service. For salon owners — manage everything from one dashboard.",
    bn: "কাছের বিশ্বস্ত সেলুন খুঁজুন, bKash/নগদ/রকেটে বুক করুন, প্রোডাক্ট কিনুন, বা হোম সার্ভিস নিন। সেলুন মালিকদের জন্য — সবকিছু এক ড্যাশবোর্ডে।"
  },
  "hero.downloadCustomer": { en: "Download Salobi", bn: "সালোবি ডাউনলোড করুন" },
  "hero.downloadOwner": { en: "Get Salobi Owner", bn: "সালোবি ওনার নিন" },
  "hero.loginAccount": { en: "Login to Your Account", bn: "আপনার অ্যাকাউন্টে লগইন করুন" },

  // Trust badges
  "trust.verifiedSalons": { en: "Verified Salons", bn: "ভেরিফাইড সেলুন" },
  "trust.bilingual": { en: "Bengali & English", bn: "বাংলা ও ইংরেজি" },
  "trust.support": { en: "24/7 Support", bn: "২৪/৭ সাপোর্ট" },

  // Two Apps Section
  "apps.title": { en: "Two Apps, One Ecosystem", bn: "দুটি অ্যাপ, একটি ইকোসিস্টেম" },
  "apps.subtitle": { en: "Whether you want to book beauty services or run a salon business, Salobi has you covered.", bn: "আপনি বিউটি সেবা বুক করতে চান বা সেলুন ব্যবসা পরিচালনা করতে চান, সালোবি আপনার জন্য।" },

  // Customer App
  "customer.title": { en: "Salobi — For You", bn: "সালোবি — আপনার জন্য" },
  "customer.subtitle": { en: "Book beauty. Shop products. Stay connected.", bn: "বিউটি বুক করুন। প্রোডাক্ট কিনুন। সংযুক্ত থাকুন।" },
  "customer.feature1": { en: "Salon & parlor discovery by location", bn: "এলাকা অনুযায়ী সেলুন ও পার্লার খুঁজুন" },
  "customer.feature2": { en: "Browse services, offers & reviews", bn: "সেবা, অফার ও রিভিউ দেখুন" },
  "customer.feature3": { en: "Book with small in-app fee, pay salon after", bn: "ছোট বুকিং ফি দিন, সেলুনে পরে পরিশোধ করুন" },
  "customer.feature4": { en: "Home beauty service with safety terms", bn: "নিরাপত্তা নীতিসহ হোম সার্ভিস" },
  "customer.feature5": { en: "Custom service request", bn: "কাস্টম সেবা অনুরোধ" },
  "customer.feature6": { en: "Beauty product shop", bn: "বিউটি প্রোডাক্ট শপ" },
  "customer.feature7": { en: "Chat with salon after booking", bn: "বুকিং এর পর সেলুনের সাথে চ্যাট" },
  "customer.feature8": { en: "Booking history & tracking", bn: "বুকিং হিস্টরি ও ট্র্যাকিং" },
  "customer.download": { en: "Download Salobi", bn: "সালোবি ডাউনলোড করুন" },
  "customer.loginAs": { en: "Login as Customer", bn: "গ্রাহক হিসেবে লগইন" },

  // Owner App
  "owner.title": { en: "Salobi Owner — For Your Business", bn: "সালোবি ওনার — আপনার ব্যবসার জন্য" },
  "owner.subtitle": { en: "Run your salon like a pro.", bn: "প্রফেশনালের মতো সেলুন চালান।" },
  "owner.feature1": { en: "Complete shop profile with photos", bn: "ছবিসহ সম্পূর্ণ শপ প্রোফাইল" },
  "owner.feature2": { en: "Booking management & notifications", bn: "বুকিং ম্যানেজমেন্ট ও নোটিফিকেশন" },
  "owner.feature3": { en: "Staff scheduling & team management", bn: "স্টাফ শিডিউলিং ও টিম ম্যানেজমেন্ট" },
  "owner.feature4": { en: "Transaction history & 5% commission", bn: "লেনদেন ইতিহাস ও ৫% কমিশন" },
  "owner.feature5": { en: "Subscription plans: Free, ৳99, ৳999", bn: "সাবস্ক্রিপশন: ফ্রি, ৳৯৯, ৳৯৯৯" },
  "owner.feature6": { en: "Boost visibility packages", bn: "বুস্ট ভিজিবিলিটি প্যাকেজ" },
  "owner.feature7": { en: "Promo codes & discounts", bn: "প্রোমো কোড ও ডিসকাউন্ট" },
  "owner.feature8": { en: "Customer chat & review replies", bn: "কাস্টমার চ্যাট ও রিভিউ রিপ্লাই" },
  "owner.download": { en: "Download Salobi Owner", bn: "সালোবি ওনার ডাউনলোড করুন" },
  "owner.loginAs": { en: "Login as Owner", bn: "মালিক হিসেবে লগইন" },
  "owner.applyShop": { en: "Apply for Shop", bn: "শপ এর জন্য আবেদন করুন" },

  // How It Works - Customer
  "howCustomer.title": { en: "How Booking Works", bn: "বুকিং কীভাবে কাজ করে" },
  "howCustomer.step1.title": { en: "Choose Location", bn: "এলাকা নির্বাচন" },
  "howCustomer.step1.desc": { en: "Choose your location & browse salons near you", bn: "আপনার এলাকা নির্বাচন করুন ও কাছের সেলুন ব্রাউজ করুন" },
  "howCustomer.step2.title": { en: "Pick Services", bn: "সেবা বেছে নিন" },
  "howCustomer.step2.desc": { en: "Pick services, offers or packages you want", bn: "পছন্দের সেবা, অফার বা প্যাকেজ বেছে নিন" },
  "howCustomer.step3.title": { en: "Pay Booking Fee", bn: "বুকিং ফি দিন" },
  "howCustomer.step3.desc": { en: "Pay booking fee via bKash/Nagad/Rocket", bn: "bKash/নগদ/রকেটে বুকিং ফি পরিশোধ করুন" },
  "howCustomer.step4.title": { en: "Visit & Pay", bn: "সেলুনে যান" },
  "howCustomer.step4.desc": { en: "Visit salon & pay remaining bill after service", bn: "সেলুনে গিয়ে সেবা শেষে বাকি বিল দিন" },

  // How It Works - Owner
  "howOwner.title": { en: "Grow Your Salon Business", bn: "আপনার সেলুন ব্যবসা বাড়ান" },
  "howOwner.step1.title": { en: "Sign Up", bn: "সাইন আপ" },
  "howOwner.step1.desc": { en: "Sign up & set up your shop profile", bn: "সাইন আপ করুন ও শপ প্রোফাইল তৈরি করুন" },
  "howOwner.step2.title": { en: "Add Services", bn: "সেবা যোগ করুন" },
  "howOwner.step2.desc": { en: "Add services, prices, offers & photos", bn: "সেবা, দাম, অফার ও ছবি যোগ করুন" },
  "howOwner.step3.title": { en: "Receive Bookings", bn: "বুকিং গ্রহণ" },
  "howOwner.step3.desc": { en: "Receive & confirm customer bookings", bn: "গ্রাহক বুকিং গ্রহণ ও নিশ্চিত করুন" },
  "howOwner.step4.title": { en: "Grow Revenue", bn: "আয় বাড়ান" },
  "howOwner.step4.desc": { en: "Track earnings, boost visibility & grow", bn: "আয় ট্র্যাক করুন, বুস্ট করুন ও বাড়ান" },

  // Services
  "services.title": { en: "Everything Beauty, One Platform", bn: "সব বিউটি সেবা, এক প্ল্যাটফর্মে" },
  "services.subtitle": { en: "From haircuts to bridal makeup, we cover all beauty services", bn: "চুল কাটা থেকে ব্রাইডাল মেকআপ, সব বিউটি সেবা এখানে" },
  "services.salon": { en: "Salon", bn: "সেলুন" },
  "services.parlor": { en: "Beauty Parlor", bn: "বিউটি পার্লার" },
  "services.spa": { en: "Spa", bn: "স্পা" },
  "services.shop": { en: "Shop", bn: "শপ" },
  "services.homeService": { en: "Home Service", bn: "হোম সার্ভিস" },

  // Pricing
  "pricing.title": { en: "Simple Plans for Every Salon", bn: "প্রতিটি সেলুনের জন্য সহজ প্ল্যান" },
  "pricing.subtitle": { en: "Start free, upgrade as you grow", bn: "ফ্রি শুরু করুন, বড় হলে আপগ্রেড করুন" },
  "pricing.free": { en: "Free", bn: "ফ্রি" },
  "pricing.monthly": { en: "Monthly", bn: "মাসিক" },
  "pricing.yearly": { en: "Yearly Premium", bn: "বার্ষিক প্রিমিয়াম" },
  "pricing.month": { en: "/month", bn: "/মাস" },
  "pricing.year": { en: "/year", bn: "/বছর" },
  "pricing.startFree": { en: "Start Free", bn: "ফ্রি শুরু করুন" },
  "pricing.goMonthly": { en: "Go Monthly", bn: "মাসিক নিন" },
  "pricing.goPremium": { en: "Go Premium", bn: "প্রিমিয়াম নিন" },
  "pricing.popular": { en: "Most Popular", bn: "সবচেয়ে জনপ্রিয়" },

  // Boost
  "boost.title": { en: "Boost Your Visibility", bn: "আপনার ভিজিবিলিটি বাড়ান" },
  "boost.subtitle": { en: "Get more customers with premium placement", bn: "প্রিমিয়াম প্লেসমেন্টে বেশি কাস্টমার পান" },
  "boost.benefit1": { en: "Profile appears at top of search", bn: "প্রোফাইল সার্চে উপরে থাকবে" },
  "boost.benefit2": { en: "More visibility = more bookings", bn: "বেশি ভিজিবিলিটি = বেশি বুকিং" },
  "boost.benefit3": { en: "Perfect for new services & offers", bn: "নতুন সেবা ও অফারের জন্য পারফেক্ট" },
  "boost.benefit4": { en: "Top listings build trust", bn: "উপরের লিস্টিং বিশ্বাস তৈরি করে" },

  // Payments
  "payments.title": { en: "Pay the Bangladeshi Way", bn: "বাংলাদেশি পদ্ধতিতে পেমেন্ট" },
  "payments.subtitle": { en: "All major mobile payment methods supported", bn: "সব প্রধান মোবাইল পেমেন্ট পদ্ধতি সাপোর্টেড" },
  "payments.customerTitle": { en: "For Customers", bn: "গ্রাহকদের জন্য" },
  "payments.customerDesc": { en: "Small booking charge in-app, full salon bill paid after service", bn: "অ্যাপে ছোট বুকিং চার্জ, সেবার পর সেলুনে পূর্ণ বিল" },
  "payments.ownerTitle": { en: "For Owners", bn: "মালিকদের জন্য" },
  "payments.ownerDesc": { en: "Receive via bKash, Nagad, Rocket with transparent 5% commission", bn: "bKash, নগদ, রকেটে গ্রহণ করুন, স্বচ্ছ ৫% কমিশন" },

  // FAQ
  "faq.title": { en: "Frequently Asked Questions", bn: "সাধারণ প্রশ্নোত্তর" },
  "faq.subtitle": { en: "Got questions? We've got answers.", bn: "প্রশ্ন আছে? উত্তর আমাদের কাছে।" },

  // About
  "about.title": { en: "About Salobi", bn: "সালোবি সম্পর্কে" },
  "about.desc": { en: "Salobi connects Bangladesh's salon, beauty parlor, and spa ecosystem — customers on one side, business owners on the other. Built for Bengali-first users with English support, local mobile payments, and location-based discovery.", bn: "সালোবি বাংলাদেশের সেলুন, বিউটি পার্লার এবং স্পা ইকোসিস্টেমকে সংযুক্ত করে — একপাশে গ্রাহক, অন্যপাশে ব্যবসার মালিক। বাংলা-প্রথম ব্যবহারকারীদের জন্য তৈরি, ইংরেজি সাপোর্টসহ, স্থানীয় মোবাইল পেমেন্ট এবং লোকেশন-ভিত্তিক আবিষ্কার।" },
  "about.mission": { en: "Our Mission", bn: "আমাদের মিশন" },
  "about.missionDesc": { en: "Make beauty services accessible, transparent, and digital for every Bangladeshi.", bn: "প্রতিটি বাংলাদেশির জন্য বিউটি সেবা সুলভ, স্বচ্ছ এবং ডিজিটাল করা।" },

  // Support
  "support.title": { en: "We're Here to Help", bn: "আমরা সাহায্যের জন্য আছি" },
  "support.phone": { en: "Phone", bn: "ফোন" },
  "support.email": { en: "Email", bn: "ইমেল" },
  "support.hours": { en: "24/7 Priority Support", bn: "২৪/৭ প্রায়োরিটি সাপোর্ট" },

  // Footer
  "footer.tagline": { en: "Bangladesh's first dedicated salon & beauty booking ecosystem", bn: "বাংলাদেশের প্রথম ডেডিকেটেড সেলুন ও বিউটি বুকিং ইকোসিস্টেম" },
  "footer.company": { en: "Company", bn: "কোম্পানি" },
  "footer.customers": { en: "For Customers", bn: "গ্রাহকদের জন্য" },
  "footer.owners": { en: "For Owners", bn: "মালিকদের জন্য" },
  "footer.legal": { en: "Legal", bn: "আইনি" },
  "footer.privacyPolicy": { en: "Privacy Policy", bn: "গোপনীয়তা নীতি" },
  "footer.terms": { en: "Terms of Service", bn: "সেবার শর্তাবলী" },
  "footer.refundPolicy": { en: "Refund Policy", bn: "ফেরত নীতি" },
  "footer.copyright": { en: "© 2026 Salobi. Made in Bangladesh.", bn: "© ২০২৬ সালোবি। বাংলাদেশে তৈরি।" },

  // CTA
  "cta.getStarted": { en: "Get Started", bn: "শুরু করুন" },
  "cta.learnMore": { en: "Learn More", bn: "আরও জানুন" },
  "cta.downloadApp": { en: "Download App", bn: "অ্যাপ ডাউনলোড করুন" },
  "cta.viewDetails": { en: "View Details", bn: "বিস্তারিত দেখুন" },

  // Misc
  "misc.km": { en: "km", bn: "কিমি" },
  "misc.taka": { en: "৳", bn: "৳" },
  "misc.reviews": { en: "reviews", bn: "রিভিউ" },
  "misc.bookings": { en: "bookings", bn: "বুকিং" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    getLanguageSnapshot,
    getServerSnapshot
  );

  const setLanguage = useCallback((lang: Language) => {
    persistLanguage(lang);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("bengali", language === "bn");
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isBengali: language === "bn" }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
