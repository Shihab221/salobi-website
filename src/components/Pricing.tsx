"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Check, X, Rocket, Zap, Crown, Star } from "lucide-react";

export default function Pricing() {
  const { t, isBengali } = useLanguage();

  const plans = [
    {
      name: { en: "Free", bn: "ফ্রি" },
      price: { en: "৳0", bn: "৳০" },
      period: { en: "/forever", bn: "/চিরকাল" },
      icon: Zap,
      color: "#6728FF",
      popular: false,
      features: [
        { text: { en: "Basic profile creation", bn: "বেসিক প্রোফাইল তৈরি" }, included: true },
        { text: { en: "Unlimited service listing", bn: "আনলিমিটেড সার্ভিস লিস্টিং" }, included: true },
        { text: { en: "Up to 30 bookings/month", bn: "মাসে ৩০ টি বুকিং" }, included: true },
        { text: { en: "View & reply reviews", bn: "রিভিউ দেখা ও রিপ্লাই" }, included: true },
        { text: { en: "Customer support chat", bn: "গ্রাহক সহায়তা চ্যাট" }, included: true },
        { text: { en: "Custom offers & discounts", bn: "কাস্টম অফার ও ডিসকাউন্ট" }, included: false },
        { text: { en: "Verified badge", bn: "ভেরিফাইড ব্যাজ" }, included: false },
        { text: { en: "Boost enabled", bn: "বুস্ট চালু" }, included: false },
      ],
      cta: { en: "Start Free", bn: "ফ্রি শুরু করুন" },
    },
    {
      name: { en: "Monthly", bn: "মাসিক" },
      price: { en: "৳99", bn: "৳৯৯" },
      period: { en: "/month", bn: "/মাস" },
      icon: Star,
      color: "#E91E63",
      popular: true,
      features: [
        { text: { en: "Everything in Free", bn: "ফ্রি এর সব কিছু" }, included: true },
        { text: { en: "Unlimited bookings", bn: "আনলিমিটেড বুকিং" }, included: true },
        { text: { en: "Custom offers & discounts", bn: "কাস্টম অফার ও ডিসকাউন্ট" }, included: true },
        { text: { en: "Verified badge", bn: "ভেরিফাইড ব্যাজ" }, included: true },
        { text: { en: "Booking notifications", bn: "বুকিং নোটিফিকেশন" }, included: true },
        { text: { en: "Priority support", bn: "প্রায়োরিটি সাপোর্ট" }, included: true },
        { text: { en: "Boost enabled", bn: "বুস্ট চালু" }, included: false },
        { text: { en: "Training support", bn: "ট্রেনিং সাপোর্ট" }, included: false },
      ],
      cta: { en: "Go Monthly", bn: "মাসিক নিন" },
    },
    {
      name: { en: "Yearly Premium", bn: "বার্ষিক প্রিমিয়াম" },
      price: { en: "৳999", bn: "৳৯৯৯" },
      period: { en: "/year", bn: "/বছর" },
      icon: Crown,
      color: "#00B341",
      popular: false,
      features: [
        { text: { en: "Everything in Monthly", bn: "মাসিক এর সব কিছু" }, included: true },
        { text: { en: "Boost enabled", bn: "বুস্ট চালু" }, included: true },
        { text: { en: "Training/workshop support", bn: "ট্রেনিং/ওয়ার্কশপ সাপোর্ট" }, included: true },
        { text: { en: "24/7 priority support", bn: "২৪/৭ প্রায়োরিটি সাপোর্ট" }, included: true },
        { text: { en: "Premium verified badge", bn: "প্রিমিয়াম ভেরিফাইড ব্যাজ" }, included: true },
        { text: { en: "Analytics dashboard", bn: "অ্যানালিটিক্স ড্যাশবোর্ড" }, included: true },
        { text: { en: "Featured placement", bn: "ফিচার্ড প্লেসমেন্ট" }, included: true },
        { text: { en: "Save ৳189/year", bn: "বছরে ৳১৮৯ সাশ্রয়" }, included: true },
      ],
      cta: { en: "Go Premium", bn: "প্রিমিয়াম নিন" },
    },
  ];

  const boostPackages = [
    { duration: { en: "24 Hours", bn: "২৪ ঘণ্টা" }, price: "৳50" },
    { duration: { en: "3 Days", bn: "৩ দিন" }, price: "৳120" },
    { duration: { en: "7 Days", bn: "৭ দিন" }, price: "৳250" },
    { duration: { en: "30 Days", bn: "৩০ দিন" }, price: "৳800" },
    { duration: { en: "6 Months", bn: "৬ মাস" }, price: "৳4,000" },
    { duration: { en: "1 Year", bn: "১ বছর" }, price: "৳7,000" },
  ];

  return (
    <section id="pricing" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF0F5] text-[#E91E63] font-medium text-sm mb-4">
            {isBengali ? "মালিকদের জন্য" : "For Owners"}
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${isBengali ? "font-bengali" : ""}`}>
            {t("pricing.title")}
          </h2>
          <p className={`text-lg text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
            {t("pricing.subtitle")}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20 pt-4">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative card-hover bg-white rounded-3xl p-8 border-2 overflow-visible ${
                plan.popular ? "border-[#E91E63] shadow-xl shadow-[#E91E63]/10" : "border-gray-100"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#E91E63] text-white text-sm font-medium rounded-full">
                  {t("pricing.popular")}
                </div>
              )}
              <div className="text-center mb-8">
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: `${plan.color}15` }}
                >
                  <plan.icon size={28} style={{ color: plan.color }} />
                </div>
                <h3 className={`text-xl font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? plan.name.bn : plan.name.en}
                </h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold" style={{ color: plan.color }}>
                    {isBengali ? plan.price.bn : plan.price.en}
                  </span>
                  <span className={`text-gray-500 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? plan.period.bn : plan.period.en}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check size={18} className="text-[#00B341] flex-shrink-0 mt-0.5" />
                    ) : (
                      <X size={18} className="text-gray-300 flex-shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${feature.included ? "text-gray-700" : "text-gray-400"} ${isBengali ? "font-bengali" : ""}`}>
                      {isBengali ? feature.text.bn : feature.text.en}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all ${
                  plan.popular
                    ? "bg-[#E91E63] text-white hover:shadow-lg hover:shadow-[#E91E63]/30"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <span className={isBengali ? "font-bengali" : ""}>
                  {isBengali ? plan.cta.bn : plan.cta.en}
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Boost Packages */}
        <div className="bg-gradient-to-r from-[#6728FF] to-[#8B5CFF] rounded-3xl p-8 lg:p-10 text-white">
          <div className="flex items-center gap-3 mb-6">
            <Rocket size={28} />
            <h3 className={`text-2xl font-bold ${isBengali ? "font-bengali" : ""}`}>
              {t("boost.title")}
            </h3>
          </div>
          <p className={`text-white/80 mb-8 max-w-2xl ${isBengali ? "font-bengali" : ""}`}>
            {t("boost.subtitle")}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {boostPackages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur rounded-2xl p-4 text-center hover:bg-white/20 transition-colors cursor-pointer"
              >
                <div className={`text-sm text-white/80 mb-1 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? pkg.duration.bn : pkg.duration.en}
                </div>
                <div className="text-xl font-bold">{pkg.price}</div>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { key: "boost.benefit1", icon: "🔝" },
              { key: "boost.benefit2", icon: "📈" },
              { key: "boost.benefit3", icon: "🎯" },
              { key: "boost.benefit4", icon: "⭐" },
            ].map((benefit, index) => (
              <div key={index} className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                <span className="text-xl">{benefit.icon}</span>
                <span className={`text-sm text-white/90 ${isBengali ? "font-bengali" : ""}`}>
                  {t(benefit.key)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
