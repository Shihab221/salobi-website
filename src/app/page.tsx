"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TwoApps from "@/components/TwoApps";
import HowItWorks from "@/components/HowItWorks";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Payments from "@/components/Payments";
import FAQ from "@/components/FAQ";
import About from "@/components/About";
import Support from "@/components/Support";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TwoApps />
        <HowItWorks />
        <Services />
        <Pricing />
        <Payments />
        <About />
        <FAQ />
        <Support />
      </main>
      <Footer />
    </>
  );
}
