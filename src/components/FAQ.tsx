"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const { t, isBengali } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: { en: "How does booking payment work?", bn: "বুকিং পেমেন্ট কীভাবে কাজ করে?" },
      answer: {
        en: "You pay a small booking fee through the app using bKash, Nagad, or Rocket. The remaining bill is paid directly at the salon after your service is completed.",
        bn: "আপনি অ্যাপের মাধ্যমে bKash, নগদ বা রকেট ব্যবহার করে একটি ছোট বুকিং ফি প্রদান করেন। বাকি বিল সেবা সম্পন্ন হওয়ার পর সরাসরি সেলুনে পরিশোধ করা হয়।"
      },
    },
    {
      question: { en: "What is the booking charge vs salon bill?", bn: "বুকিং চার্জ এবং সেলুন বিলের মধ্যে পার্থক্য কী?" },
      answer: {
        en: "The booking charge is a small advance payment (typically ৳20-50) that confirms your appointment. The salon bill is the full service cost which you pay at the salon after receiving the service.",
        bn: "বুকিং চার্জ হল একটি ছোট অগ্রিম পেমেন্ট (সাধারণত ৳২০-৫০) যা আপনার অ্যাপয়েন্টমেন্ট নিশ্চিত করে। সেলুন বিল হল সম্পূর্ণ সেবার খরচ যা আপনি সেবা গ্রহণের পর সেলুনে পরিশোধ করেন।"
      },
    },
    {
      question: { en: "Can I get a refund?", bn: "আমি কি রিফান্ড পেতে পারি?" },
      answer: {
        en: "Yes! If the salon fails to provide the service or cancels your booking, your advance payment will be refunded within 24 hours to your original payment method.",
        bn: "হ্যাঁ! যদি সেলুন সেবা প্রদানে ব্যর্থ হয় বা আপনার বুকিং বাতিল করে, আপনার অগ্রিম পেমেন্ট ২৪ ঘণ্টার মধ্যে আপনার মূল পেমেন্ট পদ্ধতিতে ফেরত দেওয়া হবে।"
      },
    },
    {
      question: { en: "How does home service work?", bn: "হোম সার্ভিস কীভাবে কাজ করে?" },
      answer: {
        en: "Home service allows beauticians to visit your location. You provide your address, select services, and book a time slot. Safety terms apply including address verification and travel charges.",
        bn: "হোম সার্ভিস বিউটিশিয়ানদের আপনার লোকেশনে আসতে দেয়। আপনি আপনার ঠিকানা দিন, সেবা নির্বাচন করুন এবং সময় বুক করুন। ঠিকানা যাচাই এবং ভ্রমণ চার্জ সহ নিরাপত্তা শর্ত প্রযোজ্য।"
      },
    },
    {
      question: { en: "Is Salobi Owner app free?", bn: "সালোবি ওনার অ্যাপ কি ফ্রি?" },
      answer: {
        en: "Yes! You can start with our Free plan which includes basic profile, unlimited service listing, and up to 30 bookings per month. Upgrade to Monthly (৳99) or Premium (৳999/year) for more features.",
        bn: "হ্যাঁ! আপনি আমাদের ফ্রি প্ল্যান দিয়ে শুরু করতে পারেন যার মধ্যে বেসিক প্রোফাইল, আনলিমিটেড সার্ভিস লিস্টিং এবং মাসে ৩০টি বুকিং অন্তর্ভুক্ত। আরও বৈশিষ্ট্যের জন্য মাসিক (৳৯৯) বা প্রিমিয়াম (৳৯৯৯/বছর) এ আপগ্রেড করুন।"
      },
    },
    {
      question: { en: "What is the 5% commission?", bn: "৫% কমিশন কী?" },
      answer: {
        en: "Salobi charges a 5% commission on each completed booking. For example, on a ৳500 order, the commission is ৳25 and you receive ৳475. This helps us maintain the platform and provide support.",
        bn: "সালোবি প্রতিটি সম্পন্ন বুকিংয়ে ৫% কমিশন চার্জ করে। উদাহরণস্বরূপ, ৳৫০০ অর্ডারে, কমিশন ৳২৫ এবং আপনি পান ৳৪৭৫। এটি আমাদের প্ল্যাটফর্ম রক্ষণাবেক্ষণ এবং সাপোর্ট প্রদানে সাহায্য করে।"
      },
    },
    {
      question: { en: "How do Boost packages work?", bn: "বুস্ট প্যাকেজ কীভাবে কাজ করে?" },
      answer: {
        en: "Boost packages increase your salon's visibility in search results. When you boost, your profile appears at the top of listings, helping you get more customers. Packages range from 24 hours (৳50) to 1 year (৳7,000).",
        bn: "বুস্ট প্যাকেজ সার্চ রেজাল্টে আপনার সেলুনের ভিজিবিলিটি বাড়ায়। বুস্ট করলে আপনার প্রোফাইল লিস্টিংয়ের শীর্ষে প্রদর্শিত হয়, যা আপনাকে বেশি কাস্টমার পেতে সাহায্য করে। প্যাকেজ ২৪ ঘণ্টা (৳৫০) থেকে ১ বছর (৳৭,০০০) পর্যন্ত।"
      },
    },
    {
      question: { en: "How do I receive payments?", bn: "আমি কীভাবে পেমেন্ট পাব?" },
      answer: {
        en: "You can configure your preferred payment method (bKash, Nagad, or Rocket) in the app settings. Payments are processed automatically and you can track all transactions in your dashboard.",
        bn: "আপনি অ্যাপ সেটিংসে আপনার পছন্দের পেমেন্ট পদ্ধতি (bKash, নগদ বা রকেট) কনফিগার করতে পারেন। পেমেন্ট স্বয়ংক্রিয়ভাবে প্রসেস হয় এবং আপনি আপনার ড্যাশবোর্ডে সমস্ত লেনদেন ট্র্যাক করতে পারেন।"
      },
    },
  ];

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3EEFF] text-[#6728FF] font-medium text-sm mb-4">
            <HelpCircle size={16} />
            FAQ
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 ${isBengali ? "font-bengali" : ""}`}>
            {t("faq.title")}
          </h2>
          <p className={`text-lg text-gray-600 ${isBengali ? "font-bengali" : ""}`}>
            {t("faq.subtitle")}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className={`font-semibold text-gray-900 pr-8 ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? faq.question.bn : faq.question.en}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-[#6728FF] flex-shrink-0 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className={`text-gray-600 leading-relaxed ${isBengali ? "font-bengali" : ""}`}>
                    {isBengali ? faq.answer.bn : faq.answer.en}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-[#6728FF] to-[#8B5CFF] rounded-3xl text-white">
          <h3 className={`text-xl font-bold mb-2 ${isBengali ? "font-bengali" : ""}`}>
            {isBengali ? "আরও প্রশ্ন আছে?" : "Still have questions?"}
          </h3>
          <p className={`text-white/80 mb-6 ${isBengali ? "font-bengali" : ""}`}>
            {isBengali ? "আমাদের সাপোর্ট টিম সবসময় সাহায্যের জন্য প্রস্তুত" : "Our support team is always ready to help"}
          </p>
          <a href="#support" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#6728FF] rounded-full font-semibold hover:shadow-lg transition-all">
            {isBengali ? "যোগাযোগ করুন" : "Contact Support"}
          </a>
        </div>
      </div>
    </section>
  );
}
