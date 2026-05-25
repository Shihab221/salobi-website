"use client";

import { useLanguage } from "@/context/LanguageContext";
import {
  MapPin,
  Search,
  CreditCard,
  Home,
  MessageSquare,
  ShoppingBag,
  Clock,
  HelpCircle,
  Image,
  Bell,
  Users,
  BarChart3,
  Tag,
  Rocket,
  Star,
  Download,
  LogIn,
  Store,
} from "lucide-react";

export default function TwoApps() {
  const { t, isBengali } = useLanguage();

  const customerFeatures = [
    { icon: MapPin, key: "customer.feature1" },
    { icon: Search, key: "customer.feature2" },
    { icon: CreditCard, key: "customer.feature3" },
    { icon: Home, key: "customer.feature4" },
    { icon: HelpCircle, key: "customer.feature5" },
    { icon: ShoppingBag, key: "customer.feature6" },
    { icon: MessageSquare, key: "customer.feature7" },
    { icon: Clock, key: "customer.feature8" },
  ];

  const ownerFeatures = [
    { icon: Image, key: "owner.feature1" },
    { icon: Bell, key: "owner.feature2" },
    { icon: Users, key: "owner.feature3" },
    { icon: BarChart3, key: "owner.feature4" },
    { icon: CreditCard, key: "owner.feature5" },
    { icon: Rocket, key: "owner.feature6" },
    { icon: Tag, key: "owner.feature7" },
    { icon: Star, key: "owner.feature8" },
  ];

  return (
    <section id="apps" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${isBengali ? "font-bengali" : ""}`}>
            {t("apps.title")}
          </h2>
          <p className={`text-lg text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
            {t("apps.subtitle")}
          </p>
        </div>

        {/* Two Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Customer Card */}
          <div id="customer" className="card-hover bg-gradient-to-br from-[#F7F4FF] to-white rounded-3xl p-8 lg:p-10 border border-[#E8E4F0]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6728FF] to-[#8B5CFF] flex items-center justify-center text-white">
                <Download size={28} />
              </div>
              <div>
                <h3 className={`text-2xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                  {t("customer.title")}
                </h3>
                <p className={`text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                  {t("customer.subtitle")}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {customerFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-white/60">
                  <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] flex items-center justify-center flex-shrink-0">
                    <feature.icon size={16} className="text-[#6728FF]" />
                  </div>
                  <span className={`text-sm text-gray-700 ${isBengali ? "font-bengali" : ""}`}>
                    {t(feature.key)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#download-customer" className="btn-primary flex-1 justify-center text-center">
                <Download size={18} />
                {t("customer.download")}
              </a>
              <a href="#login-customer" className="btn-secondary flex-1 justify-center text-center">
                <LogIn size={18} />
                {t("customer.loginAs")}
              </a>
            </div>
          </div>

          {/* Owner Card */}
          <div id="owner" className="card-hover bg-gradient-to-br from-[#FFF4F8] to-white rounded-3xl p-8 lg:p-10 border border-[#F0E4E8]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E91E63] to-[#FF6B9D] flex items-center justify-center text-white">
                <Store size={28} />
              </div>
              <div>
                <h3 className={`text-2xl font-bold text-gray-900 ${isBengali ? "font-bengali" : ""}`}>
                  {t("owner.title")}
                </h3>
                <p className={`text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
                  {t("owner.subtitle")}
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {ownerFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-white/60">
                  <div className="w-8 h-8 rounded-lg bg-[#FFF0F5] flex items-center justify-center flex-shrink-0">
                    <feature.icon size={16} className="text-[#E91E63]" />
                  </div>
                  <span className={`text-sm text-gray-700 ${isBengali ? "font-bengali" : ""}`}>
                    {t(feature.key)}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#download-owner" className="btn-primary flex-1 justify-center text-center" style={{ background: "linear-gradient(135deg, #E91E63 0%, #FF6B9D 100%)" }}>
                <Download size={18} />
                {t("owner.download")}
              </a>
              <a href="#login-owner" className="btn-secondary flex-1 justify-center text-center" style={{ borderColor: "#E91E63", color: "#E91E63" }}>
                <LogIn size={18} />
                {t("owner.loginAs")}
              </a>
            </div>

            <div className="mt-4 text-center">
              <a href="#apply" className="text-sm font-medium text-[#E91E63] hover:underline">
                {t("owner.applyShop")} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
