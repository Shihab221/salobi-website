"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Scissors, Sparkles, Heart, ShoppingBag, Home } from "lucide-react";

export default function Services() {
  const { t, isBengali } = useLanguage();
  const [activeTab, setActiveTab] = useState("salon");

  const tabs = [
    { id: "salon", icon: Scissors, labelKey: "services.salon" },
    { id: "parlor", icon: Sparkles, labelKey: "services.parlor" },
    { id: "spa", icon: Heart, labelKey: "services.spa" },
    { id: "shop", icon: ShoppingBag, labelKey: "services.shop" },
    { id: "home", icon: Home, labelKey: "services.homeService" },
  ];

  const services: Record<string, { en: string; bn: string; price: string }[]> = {
    salon: [
      { en: "Hair Cut", bn: "চুল কাটা", price: "৳150" },
      { en: "Hair Styling", bn: "হেয়ার স্টাইলিং", price: "৳300" },
      { en: "Beard Trim", bn: "দাড়ি ট্রিম", price: "৳100" },
      { en: "Shave", bn: "শেভ", price: "৳80" },
      { en: "Beard Setting", bn: "দাড়ি সেটিং", price: "৳200" },
      { en: "Hair Color", bn: "হেয়ার কালার", price: "৳500" },
      { en: "Hair Spa", bn: "হেয়ার স্পা", price: "৳800" },
      { en: "Head Massage", bn: "মাথা মালিশ", price: "৳250" },
      { en: "Facial", bn: "ফেসিয়াল", price: "৳400" },
      { en: "Skin Cleanup", bn: "স্কিন ক্লিনআপ", price: "৳350" },
      { en: "Hair Straight", bn: "হেয়ার স্ট্রেইট", price: "৳2500" },
      { en: "Groom Package", bn: "গ্রুম প্যাকেজ", price: "৳5000" },
    ],
    parlor: [
      { en: "Hair Cut", bn: "চুল কাটা", price: "৳200" },
      { en: "Hair Color", bn: "হেয়ার কালার", price: "৳800" },
      { en: "Facial", bn: "ফেসিয়াল", price: "৳500" },
      { en: "Eyebrow Threading", bn: "ভ্রু থ্রেডিং", price: "৳50" },
      { en: "Waxing", bn: "ওয়াক্সিং", price: "৳300" },
      { en: "Manicure", bn: "ম্যানিকিওর", price: "৳250" },
      { en: "Pedicure", bn: "পেডিকিওর", price: "৳350" },
      { en: "Nail Art", bn: "নেইল আর্ট", price: "৳400" },
      { en: "Bridal Makeup", bn: "ব্রাইডাল মেকআপ", price: "৳15000" },
      { en: "Party Makeup", bn: "পার্টি মেকআপ", price: "৳3000" },
      { en: "Body Polish", bn: "বডি পলিশ", price: "৳1500" },
      { en: "Bridal Package", bn: "ব্রাইডাল প্যাকেজ", price: "৳25000" },
    ],
    spa: [
      { en: "Full Body Massage", bn: "ফুল বডি ম্যাসাজ", price: "৳2000" },
      { en: "Aromatherapy", bn: "অ্যারোমাথেরাপি", price: "৳2500" },
      { en: "Hot Stone Massage", bn: "হট স্টোন ম্যাসাজ", price: "৳3000" },
      { en: "Swedish Massage", bn: "সুইডিশ ম্যাসাজ", price: "৳2500" },
      { en: "Head & Neck Massage", bn: "মাথা ও ঘাড় ম্যাসাজ", price: "৳800" },
      { en: "Foot Reflexology", bn: "ফুট রিফ্লেক্সোলজি", price: "৳1000" },
    ],
    shop: [
      { en: "Hair Serum", bn: "হেয়ার সিরাম", price: "৳450" },
      { en: "Face Cream", bn: "ফেস ক্রিম", price: "৳350" },
      { en: "Shampoo", bn: "শ্যাম্পু", price: "৳280" },
      { en: "Conditioner", bn: "কন্ডিশনার", price: "৳320" },
      { en: "Hair Oil", bn: "হেয়ার অয়েল", price: "৳250" },
      { en: "Face Wash", bn: "ফেস ওয়াশ", price: "৳180" },
    ],
    home: [
      { en: "Home Facial", bn: "হোম ফেসিয়াল", price: "৳800" },
      { en: "Home Waxing", bn: "হোম ওয়াক্সিং", price: "৳600" },
      { en: "Home Makeup", bn: "হোম মেকআপ", price: "৳3500" },
      { en: "Home Massage", bn: "হোম ম্যাসাজ", price: "৳2500" },
      { en: "Home Manicure", bn: "হোম ম্যানিকিওর", price: "৳400" },
      { en: "Home Pedicure", bn: "হোম পেডিকিওর", price: "৳500" },
    ],
  };

  return (
    <section id="services" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${isBengali ? "font-bengali" : ""}`}>
            {t("services.title")}
          </h2>
          <p className={`text-lg text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
            {t("services.subtitle")}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full font-medium text-sm transition-all ${
                activeTab === tab.id
                  ? "bg-[#6728FF] text-white shadow-lg shadow-[#6728FF]/30"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <tab.icon size={18} />
              <span className={isBengali ? "font-bengali" : ""}>{t(tab.labelKey)}</span>
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5 mb-16">
          {services[activeTab].map((service, index) => (
            <div
              key={index}
              className="service-card bg-gradient-to-br from-[#F7F4FF] to-white rounded-2xl p-4 text-center border border-[#E8E4F0] min-w-0 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#F3EEFF] mx-auto mb-3 flex items-center justify-center">
                <Scissors size={20} className="text-[#6728FF]" />
              </div>
              <h4 className={`font-semibold text-gray-900 text-sm mb-1 break-words ${isBengali ? "font-bengali" : ""}`}>
                {isBengali ? service.bn : service.en}
              </h4>
              <p className="text-[#6728FF] font-bold">{service.price}</p>
            </div>
          ))}
        </div>

        {/* Package Example */}
        <div className="relative bg-gradient-to-r from-[#6728FF] to-[#8B5CFF] rounded-3xl p-8 lg:p-10 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className={`text-2xl font-bold mb-4 ${isBengali ? "font-bengali" : ""}`}>
                {isBengali ? "প্যাকেজ অফার" : "Package Offers"}
              </h3>
              <p className={`text-white/80 mb-6 ${isBengali ? "font-bengali" : ""}`}>
                {isBengali
                  ? "একাধিক সেবা একসাথে নিন, বেশি সাশ্রয় করুন"
                  : "Bundle multiple services together and save more"}
              </p>
              <div className="flex flex-wrap gap-3">
                {["Hair Cut", "Facial", "Massage"].map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-white/20 rounded-full text-sm">
                    {item}
                  </span>
                ))}
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">+3 more</span>
              </div>
            </div>
            <div className="text-center md:text-right">
              <div className="inline-block bg-white/10 rounded-2xl p-6 min-w-[160px]">
                <div className="text-sm text-white/60 line-through">৳5,000</div>
                <div className="text-4xl font-bold">৳2,500</div>
                <div className="text-sm text-white/80 mt-1">
                  {isBengali ? "৫০% ছাড়" : "50% OFF"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
