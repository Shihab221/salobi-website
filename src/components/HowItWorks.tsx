"use client";

import { useLanguage } from "@/context/LanguageContext";
import { MapPin, Scissors, Wallet, CheckCircle, UserPlus, PlusCircle, Bell, TrendingUp } from "lucide-react";

export default function HowItWorks() {
  const { t, isBengali } = useLanguage();

  const customerSteps = [
    { icon: MapPin, titleKey: "howCustomer.step1.title", descKey: "howCustomer.step1.desc", color: "#6728FF" },
    { icon: Scissors, titleKey: "howCustomer.step2.title", descKey: "howCustomer.step2.desc", color: "#8B5CFF" },
    { icon: Wallet, titleKey: "howCustomer.step3.title", descKey: "howCustomer.step3.desc", color: "#E91E63" },
    { icon: CheckCircle, titleKey: "howCustomer.step4.title", descKey: "howCustomer.step4.desc", color: "#00B341" },
  ];

  const ownerSteps = [
    { icon: UserPlus, titleKey: "howOwner.step1.title", descKey: "howOwner.step1.desc", color: "#E91E63" },
    { icon: PlusCircle, titleKey: "howOwner.step2.title", descKey: "howOwner.step2.desc", color: "#FF6B9D" },
    { icon: Bell, titleKey: "howOwner.step3.title", descKey: "howOwner.step3.desc", color: "#6728FF" },
    { icon: TrendingUp, titleKey: "howOwner.step4.title", descKey: "howOwner.step4.desc", color: "#00B341" },
  ];

  return (
    <section id="how-it-works" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Customer Flow */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EEFF] text-[#6728FF] font-medium text-sm mb-4">
              {isBengali ? "গ্রাহকদের জন্য" : "For Customers"}
            </div>
            <h2 className={`text-3xl sm:text-4xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
              {t("howCustomer.title")}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {customerSteps.map((step, index) => (
              <div key={index} className="relative">
                {index < customerSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-200 to-gray-200" style={{ zIndex: 0 }} />
                )}
                <div className="card-hover bg-white rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: step.color }}>
                    {index + 1}
                  </div>
                  <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${step.color}15` }}>
                    <step.icon size={28} style={{ color: step.color }} />
                  </div>
                  <h3 className={`font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
                    {t(step.titleKey)}
                  </h3>
                  <p className={`text-sm text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                    {t(step.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Policy Callout */}
          <div className="mt-12 bg-white rounded-2xl p-6 border border-[#E8E4F0] max-w-3xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center text-sm">
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-[#00B341]" />
                <span className={isBengali ? "font-bengali" : ""}>
                  {isBengali ? "বুকিং ১০০% কনফার্ম" : "100% confirmed booking"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-[#00B341]" />
                <span className={isBengali ? "font-bengali" : ""}>
                  {isBengali ? "২৪ ঘণ্টায় রিফান্ড" : "24h refund policy"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <CheckCircle size={18} className="text-[#00B341]" />
                <span className={isBengali ? "font-bengali" : ""}>
                  {isBengali ? "সময়মতো উপস্থিত থাকুন" : "Be on time"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Owner Flow */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF0F5] text-[#E91E63] font-medium text-sm mb-4">
              {isBengali ? "মালিকদের জন্য" : "For Owners"}
            </div>
            <h2 className={`text-3xl sm:text-4xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
              {t("howOwner.title")}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ownerSteps.map((step, index) => (
              <div key={index} className="relative">
                {index < ownerSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-gray-200 to-gray-200" style={{ zIndex: 0 }} />
                )}
                <div className="card-hover bg-white rounded-2xl p-6 text-center relative z-10">
                  <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg" style={{ backgroundColor: step.color }}>
                    {index + 1}
                  </div>
                  <div className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: `${step.color}15` }}>
                    <step.icon size={28} style={{ color: step.color }} />
                  </div>
                  <h3 className={`font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
                    {t(step.titleKey)}
                  </h3>
                  <p className={`text-sm text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                    {t(step.descKey)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
