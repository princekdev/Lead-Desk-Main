import React from "react";
import Hero from "../components/Hero";
import Features from "../components/Features";
import WhyChooseUs from "../components/WhyChooseUs";
import CTA from "../components/CTA";
import ContactSection from "../components/ContactSection";

const LandingPage = () => {
  return (
    <>
      <Hero />
      <Features />
      <WhyChooseUs />
      <CTA />
      <ContactSection />
    </>
  );
};

export default LandingPage;
