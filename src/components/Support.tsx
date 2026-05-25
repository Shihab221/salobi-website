"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Phone, Mail, Clock, MessageCircle, Headphones } from "lucide-react";

export default function Support() {
  const { t, isBengali } = useLanguage();

  return (
    <section id="support" className="section-padding bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EEFF] text-[#6728FF] font-medium text-sm mb-4">
            <Headphones size={16} />
            {isBengali ? "সাপোর্ট" : "Support"}
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${isBengali ? "font-bengali" : ""}`}>
            {t("support.title")}
          </h2>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {/* Phone */}
          <a
            href="tel:+8801743439067"
            className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100"
          >
            <div className="w-14 h-14 rounded-full bg-[#F3EEFF] mx-auto mb-4 flex items-center justify-center">
              <Phone size={24} className="text-[#6728FF]" />
            </div>
            <h3 className={`font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
              {t("support.phone")}
            </h3>
            <p className="text-[#6728FF] font-semibold">01743439067</p>
            <p className={`text-sm text-gray-500 mt-1 ${isBengali ? "font-bengali" : ""}`}>
              {isBengali ? "কল বা মেসেজ করুন" : "Call or message"}
            </p>
          </a>

          {/* Email */}
          <a
            href="mailto:haditipu31h@gmail.com"
            className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100"
          >
            <div className="w-14 h-14 rounded-full bg-[#FFF0F5] mx-auto mb-4 flex items-center justify-center">
              <Mail size={24} className="text-[#E91E63]" />
            </div>
            <h3 className={`font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
              {t("support.email")}
            </h3>
            <p className="text-[#E91E63] font-semibold text-sm break-all">haditipu31h@gmail.com</p>
            <p className={`text-sm text-gray-500 mt-1 ${isBengali ? "font-bengali" : ""}`}>
              {isBengali ? "ইমেল পাঠান" : "Send us an email"}
            </p>
          </a>

          {/* Hours */}
          <div className="card-hover bg-white rounded-2xl p-6 text-center border border-gray-100">
            <div className="w-14 h-14 rounded-full bg-[#E8FFF0] mx-auto mb-4 flex items-center justify-center">
              <Clock size={24} className="text-[#00B341]" />
            </div>
            <h3 className={`font-bold text-gray-900 mb-2 ${isBengali ? "font-bengali" : ""}`}>
              {t("support.hours")}
            </h3>
            <p className="text-[#00B341] font-semibold">24/7</p>
            <p className={`text-sm text-gray-500 mt-1 ${isBengali ? "font-bengali" : ""}`}>
              {isBengali ? "প্রিমিয়াম সাবস্ক্রাইবারদের জন্য" : "For premium subscribers"}
            </p>
          </div>
        </div>

        {/* Chat CTA */}
        <div className="bg-gradient-to-r from-[#6728FF] to-[#8B5CFF] rounded-3xl p-8 lg:p-10 text-white text-center">
          <MessageCircle size={48} className="mx-auto mb-4 opacity-80" />
          <h3 className={`text-2xl font-bold mb-2 ${isBengali ? "font-bengali" : ""}`}>
            {isBengali ? "অ্যাপ থেকে চ্যাট করুন" : "Chat from the App"}
          </h3>
          <p className={`text-white/80 mb-6 max-w-md mx-auto ${isBengali ? "font-bengali" : ""}`}>
            {isBengali
              ? "সালোবি অ্যাপ থেকে সরাসরি আমাদের সাপোর্ট টিমের সাথে চ্যাট করুন"
              : "Chat directly with our support team from the Salobi app"}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#download-customer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#6728FF] rounded-full font-semibold hover:shadow-lg transition-all">
              {isBengali ? "সালোবি ডাউনলোড" : "Download Salobi"}
            </a>
            <a href="#download-owner" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white border border-white/30 rounded-full font-semibold hover:bg-white/20 transition-all">
              {isBengali ? "সালোবি ওনার ডাউনলোড" : "Download Salobi Owner"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
