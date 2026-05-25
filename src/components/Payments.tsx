"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Shield, CheckCircle, Smartphone, Wallet, ArrowRight, Users, Store } from "lucide-react";

export default function Payments() {
  const { t, isBengali } = useLanguage();

  return (
    <section id="payments" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${isBengali ? "font-bengali" : ""}`}>
            {t("payments.title")}
          </h2>
          <p className={`text-lg text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
            {t("payments.subtitle")}
          </p>
        </div>

        {/* Payment Methods */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {[
            { name: "bKash", color: "#E2136E", icon: "💳" },
            { name: "Nagad", color: "#FF6B00", icon: "💳" },
            { name: "Rocket", color: "#8B2B8B", icon: "💳" },
            { name: isBengali ? "ক্যাশ" : "Cash", color: "#00B341", icon: "💵" },
          ].map((method, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white shadow-lg border border-gray-100"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: `${method.color}15` }}
              >
                {method.icon}
              </div>
              <span className="font-bold text-lg" style={{ color: method.color }}>
                {method.name}
              </span>
            </div>
          ))}
        </div>

        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Customer Side */}
          <div className="bg-gradient-to-br from-[#F7F4FF] to-white rounded-3xl p-8 border border-[#E8E4F0]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#6728FF] flex items-center justify-center">
                <Users size={24} className="text-white" />
              </div>
              <h3 className={`text-xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                {t("payments.customerTitle")}
              </h3>
            </div>
            <p className={`text-gray-600 mb-6 ${isBengali ? "font-bengali" : ""}`}>
              {t("payments.customerDesc")}
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                <Smartphone size={24} className="text-[#6728FF] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={`font-semibold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "অ্যাপে বুকিং ফি" : "In-app booking fee"}
                  </div>
                  <div className={`text-sm text-gray-500 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "ছোট অগ্রিম চার্জ" : "Small advance charge"}
                  </div>
                </div>
                <ArrowRight size={20} className="text-gray-400 shrink-0" />
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                <Wallet size={24} className="text-[#00B341] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={`font-semibold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "সেলুনে বাকি বিল" : "Pay remaining at salon"}
                  </div>
                  <div className={`text-sm text-gray-500 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "সেবার পর পরিশোধ" : "After service completion"}
                  </div>
                </div>
                <ArrowRight size={20} className="text-gray-400 shrink-0" />
              </div>

              <div className="flex items-center gap-4 p-4 bg-white rounded-xl">
                <Shield size={24} className="text-[#E91E63] shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className={`font-semibold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "২৪ ঘণ্টায় রিফান্ড" : "24h refund guarantee"}
                  </div>
                  <div className={`text-sm text-gray-500 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "সেবায় ব্যর্থ হলে" : "If service fails"}
                  </div>
                </div>
                <ArrowRight size={20} className="text-gray-400 shrink-0" />
              </div>
            </div>
          </div>

          {/* Owner Side */}
          <div className="bg-gradient-to-br from-[#FFF4F8] to-white rounded-3xl p-8 border border-[#F0E4E8]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#E91E63] flex items-center justify-center">
                <Store size={24} className="text-white" />
              </div>
              <h3 className={`text-xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                {t("payments.ownerTitle")}
              </h3>
            </div>
            <p className={`text-gray-600 mb-6 ${isBengali ? "font-bengali" : ""}`}>
              {t("payments.ownerDesc")}
            </p>

            {/* Commission Example */}
            <div className="bg-white rounded-xl p-6 mb-6">
              <div className={`text-sm text-gray-500 mb-4 ${isBengali ? "font-bengali" : ""}`}>
                {isBengali ? "উদাহরণ: ৳৫০০ অর্ডার" : "Example: ৳500 order"}
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className={`text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "মোট অর্ডার" : "Total Order"}
                  </span>
                  <span className="font-bold">৳500</span>
                </div>
                <div className="flex justify-between items-center text-[#E91E63]">
                  <span className={isBengali ? "font-bengali" : ""}>
                    {isBengali ? "অ্যাপ কমিশন (৫%)" : "App Commission (5%)"}
                  </span>
                  <span className="font-bold">- ৳25</span>
                </div>
                <hr />
                <div className="flex justify-between items-center text-[#00B341]">
                  <span className={`font-semibold ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? "আপনার আয়" : "Your Earnings"}
                  </span>
                  <span className="font-bold text-xl">৳475</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { icon: "✓", text: isBengali ? "স্বচ্ছ লেনদেন" : "Transparent" },
                { icon: "✓", text: isBengali ? "দ্রুত পেমেন্ট" : "Fast payout" },
                { icon: "✓", text: isBengali ? "সব MFS সাপোর্ট" : "All MFS supported" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-2 bg-[#FFF0F5] rounded-full text-sm">
                  <CheckCircle size={14} className="text-[#00B341]" />
                  <span className={`text-gray-700 ${isBengali ? "font-bengali" : ""}`}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {[
            { icon: Shield, text: isBengali ? "নিরাপদ পেমেন্ট" : "Secure Payment" },
            { icon: CheckCircle, text: isBengali ? "ভেরিফাইড সেলুন" : "Verified Salons" },
            { icon: Smartphone, text: isBengali ? "ইনস্ট্যান্ট বুকিং" : "Instant Booking" },
          ].map((badge, index) => (
            <div key={index} className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-full">
              <badge.icon size={20} className="text-[#6728FF]" />
              <span className={`font-medium text-gray-700 ${isBengali ? "font-bengali" : ""}`}>{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
