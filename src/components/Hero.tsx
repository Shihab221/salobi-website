"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Download, ArrowRight } from "lucide-react";

export default function Hero() {
  const { t, isBengali } = useLanguage();

  const trustBadges = [
    { icon: "💳", text: "bKash" },
    { icon: "💳", text: "Nagad" },
    { icon: "💳", text: "Rocket" },
    { icon: "✓", key: "trust.verifiedSalons" },
    { icon: "🌐", key: "trust.bilingual" },
    { icon: "📞", key: "trust.support" },
  ];

  return (
    <section id="home" className="relative gradient-hero pt-24 pb-16 md:pt-28 md:pb-20 lg:pt-32 lg:pb-24">
      {/* Background Blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="blob w-72 h-72 sm:w-96 sm:h-96 bg-[#6728FF] top-20 -left-24 sm:-left-48 opacity-20" />
        <div className="blob w-64 h-64 sm:w-80 sm:h-80 bg-[#E91E63] top-40 -right-16 sm:right-0 opacity-15" />
        <div className="blob w-48 h-48 sm:w-64 sm:h-64 bg-[#8B5CFF] bottom-20 left-1/4 sm:left-1/3 opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EEFF] text-[#6728FF] font-medium text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#6728FF] animate-pulse" />
              {t("hero.badge")}
            </div>

            {/* Title */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6 ${isBengali ? "font-bengali" : ""}`}>
              {t("hero.title")}
              <br />
              <span className="bg-gradient-to-r from-[#6728FF] to-[#E91E63] bg-clip-text text-transparent">
                {t("hero.titleHighlight")}
              </span>
            </h1>

            {/* Subtitle */}
            <p className={`text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
              {t("hero.subtitle")}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a href="#customer" className="btn-primary text-base justify-center">
                <Download size={20} />
                {t("hero.downloadCustomer")}
              </a>
              <a href="#owner" className="btn-secondary text-base justify-center">
                {t("hero.downloadOwner")}
                <ArrowRight size={20} />
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white rounded-full shadow-sm border border-gray-100"
                >
                  <span className="text-sm">{badge.icon}</span>
                  <span className="text-gray-700 font-medium text-xs">
                    {badge.key ? t(badge.key) : badge.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Phone Mockups */}
          <div className="flex justify-center lg:justify-end mt-10 lg:mt-0">
            <div className="relative w-[260px] sm:w-[300px]">
              {/* Owner Phone (Behind) */}
              <div className="phone-mockup w-[72%] absolute left-0 top-6 -rotate-6 opacity-85 hidden sm:block">
                <div className="phone-screen aspect-[9/18] bg-gradient-to-b from-[#F7F4FF] to-white p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[10px] font-semibold text-gray-800">
                      {isBengali ? "ড্যাশবোর্ড" : "Dashboard"}
                    </div>
                    <div className="w-6 h-6 rounded-full bg-[#F3EEFF]" />
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 mb-3">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="aspect-square rounded-lg bg-[#F3EEFF] flex items-center justify-center">
                        <div className="w-3 h-3 rounded bg-[#6728FF] opacity-30" />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <div className="h-8 rounded-lg bg-[#F3EEFF]" />
                    <div className="h-8 rounded-lg bg-[#F3EEFF]" />
                  </div>
                </div>
              </div>

              {/* Customer Phone (Front) */}
              <div className="phone-mockup w-[82%] relative z-10 rotate-3 ml-auto">
                <div className="phone-screen aspect-[9/18] bg-gradient-to-b from-white to-[#F7F4FF] p-3">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[10px] font-semibold text-gray-800">
                      {isBengali ? "সেলুন খুঁজুন" : "Find Salons"}
                    </div>
                    <div className="w-5 h-5 rounded-full bg-[#6728FF]" />
                  </div>
                  <div className="h-7 rounded-lg bg-gray-100 mb-3 flex items-center px-2">
                    <div className="w-3 h-3 rounded bg-gray-300 mr-2" />
                    <div className="text-[9px] text-gray-400">
                      {isBengali ? "অনুসন্ধান করুন..." : "Search..."}
                    </div>
                  </div>
                  <div className="text-[9px] font-semibold text-gray-600 mb-2">
                    {isBengali ? "ট্রেন্ডিং সেলুন" : "Trending Salons"}
                  </div>
                  <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex gap-2 p-1.5 rounded-lg bg-white shadow-sm">
                        <div className="w-9 h-9 rounded-md bg-gradient-to-br from-[#F3EEFF] to-[#E91E63]/10 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="h-2.5 w-14 bg-gray-200 rounded mb-1" />
                          <div className="h-2 w-10 bg-gray-100 rounded mb-1" />
                          <div className="flex items-center gap-0.5">
                            <span className="text-yellow-400 text-[8px]">★</span>
                            <span className="text-[8px] text-gray-500">4.{9 - i}</span>
                          </div>
                        </div>
                        <div className="text-[9px] font-bold text-[#6728FF]">৳{150 + i * 50}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {[
            { value: "500+", label: isBengali ? "সেলুন" : "Salons" },
            { value: "10K+", label: isBengali ? "বুকিং" : "Bookings" },
            { value: "4.8", label: isBengali ? "গড় রেটিং" : "Avg Rating", suffix: "★" },
            { value: "8", label: isBengali ? "বিভাগ" : "Divisions" },
          ].map((stat, index) => (
            <div key={index} className="text-center p-5 lg:p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
              <div className="text-2xl lg:text-3xl font-bold text-[#6728FF] mb-1">
                {stat.value}
                {stat.suffix && <span className="text-yellow-400">{stat.suffix}</span>}
              </div>
              <div className="text-xs lg:text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
