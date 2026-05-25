"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Heart, Target, Globe, Users, Smartphone, Shield } from "lucide-react";

export default function About() {
  const { t, isBengali } = useLanguage();

  const values = [
    {
      icon: Globe,
      title: { en: "Local First", bn: "স্থানীয় প্রথম" },
      desc: { en: "Built for Bangladesh, in Bengali", bn: "বাংলাদেশের জন্য, বাংলায় তৈরি" },
    },
    {
      icon: Shield,
      title: { en: "Trust & Safety", bn: "বিশ্বাস ও নিরাপত্তা" },
      desc: { en: "Verified salons, secure payments", bn: "ভেরিফাইড সেলুন, নিরাপদ পেমেন্ট" },
    },
    {
      icon: Smartphone,
      title: { en: "Mobile First", bn: "মোবাইল ফার্স্ট" },
      desc: { en: "Designed for smartphone users", bn: "স্মার্টফোন ব্যবহারকারীদের জন্য ডিজাইন" },
    },
    {
      icon: Users,
      title: { en: "Community", bn: "কমিউনিটি" },
      desc: { en: "Connecting customers & salons", bn: "গ্রাহক ও সেলুনকে সংযুক্ত করা" },
    },
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EEFF] text-[#6728FF] font-medium text-sm mb-6">
              <Heart size={16} />
              {isBengali ? "আমাদের গল্প" : "Our Story"}
            </div>
            <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 ${isBengali ? "font-bengali" : ""}`}>
              {t("about.title")}
            </h2>
            <p className={`text-lg text-gray-600 mb-8 leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
              {t("about.desc")}
            </p>

            {/* Mission */}
            <div className="bg-gradient-to-r from-[#F7F4FF] to-white rounded-2xl p-6 border border-[#E8E4F0]">
              <div className="flex items-center gap-3 mb-3">
                <Target size={24} className="text-[#6728FF]" />
                <h3 className={`text-xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                  {t("about.mission")}
                </h3>
              </div>
              <p className={`text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                {t("about.missionDesc")}
              </p>
            </div>
          </div>

          {/* Right - Values Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="card-hover bg-gradient-to-br from-[#F7F4FF] to-white rounded-2xl p-6 border border-[#E8E4F0]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#6728FF] flex items-center justify-center mb-4">
                  <value.icon size={24} className="text-white" />
                </div>
                <h4 className={`font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? value.title.bn : value.title.en}
                </h4>
                <p className={`text-sm text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? value.desc.bn : value.desc.en}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "8", label: { en: "Divisions", bn: "বিভাগ" } },
            { value: "64", label: { en: "Districts", bn: "জেলা" } },
            { value: "500+", label: { en: "Salons", bn: "সেলুন" } },
            { value: "2", label: { en: "Languages", bn: "ভাষা" } },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-gray-50">
              <div className="text-3xl lg:text-4xl font-bold text-[#6728FF] mb-1">{stat.value}</div>
              <div className={`text-sm text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                {isBengali ? stat.label.bn : stat.label.en}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
