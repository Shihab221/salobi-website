"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);

  const navItems = [
    { key: "nav.home", href: "#home" },
    { key: "nav.howItWorks", href: "#how-it-works" },
    { key: "nav.forCustomers", href: "#customer" },
    { key: "nav.forOwners", href: "#owner" },
    { key: "nav.pricing", href: "#pricing" },
    { key: "nav.faq", href: "#faq" },
    { key: "nav.support", href: "#support" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 lg:h-[4.5rem]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6728FF] to-[#8B5CFF] flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <span className="text-xl font-bold text-gray-900">
              {language === "bn" ? "সালোবি" : "Salobi"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center justify-center gap-5 flex-1 min-w-0 px-4">
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-[#6728FF] transition-colors whitespace-nowrap"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden xl:flex items-center gap-2 shrink-0">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === "en" ? "bn" : "en")}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-sm font-medium"
            >
              <Globe size={16} />
              {language === "en" ? "বাংলা" : "English"}
            </button>

            {/* Login Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-[#6728FF] transition-colors"
              >
                {t("nav.login")}
                <ChevronDown size={16} />
              </button>
              {loginDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  <a
                    href="#login-customer"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F3EEFF] hover:text-[#6728FF]"
                  >
                    {t("customer.loginAs")}
                  </a>
                  <a
                    href="#login-owner"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#F3EEFF] hover:text-[#6728FF]"
                  >
                    {t("owner.loginAs")}
                  </a>
                </div>
              )}
            </div>

            {/* CTA Buttons */}
            <a href="#customer" className="btn-secondary btn-sm">
              {t("nav.bookNow")}
            </a>
            <a href="#owner" className="btn-primary btn-sm">
              {t("nav.partnerWithUs")}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden py-4 border-t border-gray-100">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-gray-600 hover:bg-[#F3EEFF] hover:text-[#6728FF] rounded-lg transition-colors"
                >
                  {t(item.key)}
                </a>
              ))}
              <hr className="my-2" />
              <button
                onClick={() => setLanguage(language === "en" ? "bn" : "en")}
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <Globe size={16} />
                {language === "en" ? "বাংলা" : "English"}
              </button>
              <a href="#login" className="px-4 py-3 text-sm font-medium text-[#6728FF]">
                {t("nav.login")}
              </a>
              <div className="flex gap-3 px-4 pt-2">
                <a href="#customer" className="btn-secondary text-sm py-2 px-4 flex-1 justify-center text-center">
                  {t("nav.bookNow")}
                </a>
                <a href="#owner" className="btn-primary text-sm py-2 px-4 flex-1 justify-center text-center">
                  {t("nav.partnerWithUs")}
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
