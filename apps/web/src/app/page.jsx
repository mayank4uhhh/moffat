"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Heart,
  PawPrint,
  Leaf,
  Phone,
  MapPin,
  ArrowRight,
  Info,
  Menu as MenuIcon,
  X,
} from "lucide-react";
import { menuData } from "@/data/menu";

// --- Components ---

const SplatterBox = ({ children, color, className = "", style = {} }) => {
  return (
    <div
      className={`relative p-6 ${color} rounded-[40px] shadow-lg border-4 border-black transition-transform hover:scale-[1.02] ${className}`}
      style={{
        ...style,
        boxShadow: "8px 8px 0px rgba(0,0,0,0.2)",
      }}
    >
      {/* Hand-drawn Splatter Mask Effect (Simulated with pseudo-elements) */}
      <div className="absolute -top-3 -left-3 w-12 h-12 bg-inherit rounded-full blur-[2px] opacity-70" />
      <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-inherit rounded-full blur-[3px] opacity-70" />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

const StickerBadge = ({ text, color, className = "" }) => {
  return (
    <div
      className={`inline-block px-4 py-2 ${color} text-white font-['Special_Elite'] text-xl rounded-lg border-2 border-black rotate-[-5deg] shadow-md ${className}`}
      style={{
        boxShadow: "4px 4px 0px rgba(0,0,0,1)",
        clipPath:
          "polygon(5% 0%, 95% 0%, 100% 5%, 100% 95%, 95% 100%, 5% 100%, 0% 95%, 0% 5%)",
      }}
    >
      {text}
    </div>
  );
};

const RainbowFooter = () => {
  return (
    <footer className="relative mt-20 pt-10">
      {/* Rainbow Stripes */}
      <div className="flex h-8 w-full overflow-hidden border-y-4 border-black">
        <div className="flex-1 bg-[#FF0000]" /> {/* Red */}
        <div className="flex-1 bg-[#FFD700]" /> {/* Yellow */}
        <div className="flex-1 bg-[#32CD32]" /> {/* Green */}
        <div className="flex-1 bg-[#87CEEB]" /> {/* Blue */}
        <div className="flex-1 bg-[#FF1493]" /> {/* Pink */}
        <div className="flex-1 bg-[#FF0000]" /> {/* Red */}
        <div className="flex-1 bg-[#FFD700]" /> {/* Yellow */}
        <div className="flex-1 bg-[#32CD32]" /> {/* Green */}
        <div className="flex-1 bg-[#87CEEB]" /> {/* Blue */}
        <div className="flex-1 bg-[#FF1493]" /> {/* Pink */}
      </div>

      <div className="bg-[#fcfaf7] p-12 border-t-4 border-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 font-['Special_Elite']">
          <div>
            <h3 className="text-3xl font-['Bubblegum_Sans'] text-[#FF0000] mb-4">
              Visit Us
            </h3>
            <p className="text-lg flex items-center gap-2">
              <MapPin className="text-[#32CD32]" size={20} />
              65 High St, Moffat DG10 9HG
            </p>
            <p className="text-lg flex items-center gap-2 mt-2">
              <Phone className="text-[#87CEEB]" size={20} />
              +44 1683 221211
            </p>
          </div>

          <div className="flex flex-col items-center justify-center">
            <h2 className="text-4xl font-['Bubblegum_Sans'] text-[#FF1493] rotate-2">
              Mutchies Munchies
            </h2>
            <p className="text-center mt-2 italic font-['Quicksand']">
              Moffat's Most Colorful Corner
            </p>
          </div>

          <div className="text-right">
            <h3 className="text-3xl font-['Bubblegum_Sans'] text-[#32CD32] mb-4">
              Our Vibes
            </h3>
            <div className="flex justify-end gap-4 text-xl">
              <div className="flex flex-col items-center text-[#FFD700]">
                <PawPrint size={32} />
                <span className="text-xs">Dog Friendly</span>
              </div>
              <div className="flex flex-col items-center text-[#32CD32]">
                <Leaf size={32} />
                <span className="text-xs">Vegan/GF</span>
              </div>
              <div className="flex flex-col items-center text-[#FF0000]">
                <Heart size={32} fill="currentColor" />
                <span className="text-xs">Happy Place</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 text-sm opacity-50 border-t border-gray-200 pt-6">
          © 2026 Mutchies Munchies - Handmade with Love in Moffat
        </div>
      </div>
    </footer>
  );
};

// --- Main Page ---

export default function MutchiesMunchies() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen selection:bg-[#FF1493] selection:text-white"
      style={{
        backgroundImage: `url('https://raw.createusercontent.com/6867daaf-99f4-4138-9be8-8a7bc00816ed/')`,
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
      }}
    >
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-2"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#FFD700] rounded-full border-2 border-black flex items-center justify-center rotate-[-10deg] shadow-sm">
              <span className="font-['Bubblegum_Sans'] text-2xl">M</span>
            </div>
            <span className="font-['Bubblegum_Sans'] text-3xl text-black hidden sm:block">
              Mutchies <span className="text-[#FF0000]">Munchies</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-['Special_Elite'] text-xl">
            <a href="#menu" className="hover:text-[#FF1493] transition-colors">
              Menu
            </a>
            <a href="#about" className="hover:text-[#32CD32] transition-colors">
              About
            </a>
            <a
              href="#location"
              className="hover:text-[#87CEEB] transition-colors"
            >
              Find Us
            </a>
            <div className="px-6 py-2 bg-[#FF0000] text-white rounded-full border-2 border-black shadow-md hover:rotate-2 transition-transform cursor-pointer">
              Cash Only!
            </div>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(true)}>
            <MenuIcon size={32} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#FFD700] flex flex-col p-12">
          <button className="self-end" onClick={() => setIsMenuOpen(false)}>
            <X size={48} />
          </button>
          <div className="flex flex-col gap-8 mt-12 font-['Bubblegum_Sans'] text-5xl">
            <a href="#menu" onClick={() => setIsMenuOpen(false)}>
              Menu
            </a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>
              About
            </a>
            <a href="#location" onClick={() => setIsMenuOpen(false)}>
              Find Us
            </a>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 space-y-6">
            <StickerBadge
              text="EST. 2012"
              color="bg-[#32CD32]"
              className="mb-4"
            />
            <h1 className="font-['Bubblegum_Sans'] text-6xl md:text-8xl leading-tight text-black drop-shadow-sm">
              Moffat’s Most <br />
              <span className="text-[#FF1493]">Colorful</span> Corner
            </h1>
            <p className="font-['Special_Elite'] text-2xl md:text-3xl max-w-xl text-gray-800 leading-relaxed">
              Welcome to Our Happy Place. <br />
              Homemade food, award-winning scones, and doggies everywhere!
            </p>
            <div className="flex flex-wrap gap-4 pt-6">
              <button className="px-8 py-4 bg-[#FF0000] text-white font-['Bubblegum_Sans'] text-2xl rounded-[30px] border-4 border-black shadow-[6px_6px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_black] transition-all">
                See Our Munchies
              </button>
              <button className="px-8 py-4 bg-white text-black font-['Bubblegum_Sans'] text-2xl rounded-[30px] border-4 border-black shadow-[6px_6px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_black] transition-all flex items-center gap-2">
                Say Hello <ArrowRight />
              </button>
            </div>
          </div>

          <div className="relative">
            {/* Collage/Scrapbook Layout */}
            <div className="relative w-full aspect-square md:aspect-auto md:h-[600px] rounded-[60px] border-8 border-white shadow-2xl overflow-hidden rotate-[-2deg]">
              <img
                src="https://ucarecdn.com/74b1d46e-e07f-4d75-8ca6-ff88e06d5d6b/-/format/auto/"
                alt="Cafe Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-8 left-8 text-white font-['Special_Elite'] text-2xl">
                "Pure Happiness in a Cup"
              </div>
            </div>

            {/* Floating Accents */}
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#FFD700] rounded-full border-4 border-black p-4 flex items-center justify-center rotate-12 shadow-xl mascot-bounce">
              <div className="text-center">
                <div className="font-['Bubblegum_Sans'] text-4xl">AWARD</div>
                <div className="font-['Special_Elite'] text-xl">
                  WINNING SCONES
                </div>
              </div>
            </div>

            <div className="absolute -bottom-12 -left-12 p-4 bg-white border-4 border-black rounded-[20px] shadow-lg rotate-[-12deg] hidden md:block">
              <img
                src="https://ucarecdn.com/0e22c52b-d35d-46d0-be28-7df508ec7c50/-/format/auto/"
                alt="Coffee and Scone"
                className="w-40 h-40 object-cover rounded-[10px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Munchies Grid (Menu) */}
      <section id="menu" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-['Bubblegum_Sans'] text-5xl md:text-7xl text-black mb-4">
                The <span className="text-[#32CD32]">Munchies</span> Grid
              </h2>
              <p className="font-['Special_Elite'] text-2xl text-gray-700 max-w-2xl">
                Distinctly Scottish, undeniably quirky. Hand-cooked goodness for
                every craving.
              </p>
            </div>
            <StickerBadge
              text="CASH ONLY!"
              color="bg-[#FF0000]"
              className="text-2xl"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {menuData.munchies.map((item, idx) => (
              <SplatterBox
                key={idx}
                color={item.color}
                className={
                  idx % 2 === 0
                    ? "rotate-[-1deg]"
                    : "rotate-[1deg] translate-y-4"
                }
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-white/40 rounded-full font-['Special_Elite'] text-sm border border-black/20">
                    {item.type}
                  </span>
                  <span className="font-['Bubblegum_Sans'] text-2xl">
                    {item.price}
                  </span>
                </div>
                <h3 className="font-['Bubblegum_Sans'] text-3xl mb-3">
                  {item.name}
                </h3>
                <p className="font-['Special_Elite'] text-lg leading-relaxed opacity-90">
                  {item.description}
                </p>
                <div className="mt-6 flex gap-2">
                  <Heart className="text-[#FF0000] fill-current" size={20} />
                  <Heart
                    className="text-[#FF0000] fill-current opacity-40"
                    size={20}
                  />
                  <Heart
                    className="text-[#FF0000] fill-current opacity-10"
                    size={20}
                  />
                </div>
              </SplatterBox>
            ))}

            {/* Custom Interactive Block */}
            <div className="lg:col-span-2 bg-white/40 backdrop-blur-sm rounded-[40px] border-4 border-dashed border-black/30 p-12 flex flex-col md:flex-row items-center gap-12 rotate-[-0.5deg]">
              <div className="flex-1 space-y-6">
                <h3 className="font-['Bubblegum_Sans'] text-5xl text-[#87CEEB]">
                  Vegan & GF?
                </h3>
                <p className="font-['Special_Elite'] text-xl leading-relaxed">
                  We've got you covered! Just ask the "Go Girls" (our amazing
                  staff) about our daily options. Our gluten-free carrot cake is
                  a legend in its own right!
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#32CD32] rounded-full flex items-center justify-center border-2 border-black shadow-md">
                    <Leaf color="white" size={32} />
                  </div>
                  <span className="font-['Bubblegum_Sans'] text-2xl italic">
                    100% Inclusion
                  </span>
                </div>
              </div>
              <div className="w-full md:w-64 h-64 bg-[#FF1493] rounded-[40px] border-4 border-black p-4 flex items-center justify-center rotate-3 shadow-xl">
                <img
                  src="https://ucarecdn.com/5959d7da-43d5-4f4d-a6df-d5ac4f3349e6/-/format/auto/"
                  alt="Menu Feature"
                  className="w-full h-full object-cover rounded-[30px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Tactile Craft */}
      <section id="about" className="py-20 px-6 bg-white/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="absolute -inset-4 bg-[#FFD700] rounded-[60px] rotate-[-3deg] -z-10 shadow-lg" />
              <div className="bg-white p-6 rounded-[40px] border-4 border-black shadow-xl rotate-[1deg]">
                <img
                  src="https://ucarecdn.com/dc513236-cb6a-46c5-b32a-6a91e0569ec4/-/format/auto/"
                  alt="Cafe Detail"
                  className="w-full h-auto rounded-[30px] border-4 border-gray-100"
                />
                <div className="mt-8 font-['Special_Elite'] text-xl space-y-4">
                  <p>
                    "Bright and cheerful cafe... beautifully bright happy
                    decor."
                  </p>
                  <div className="flex items-center justify-between text-sm opacity-60">
                    <span>— Local Guide Review</span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Heart
                          key={i}
                          size={14}
                          className="fill-[#FF0000] text-[#FF0000]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-8">
              <h2 className="font-['Bubblegum_Sans'] text-5xl md:text-7xl">
                The "Mutchie" <br />
                <span className="text-[#FF1493]">DNA</span>
              </h2>
              <div className="space-y-6 font-['Special_Elite'] text-xl leading-relaxed">
                <p>
                  We are a{" "}
                  <span className="underline decoration-[#FF0000] decoration-4">
                    Rainbow-over-Rustic
                  </span>{" "}
                  retreat. A place where "shabby chic" meets a box of melted
                  crayons.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 bg-[#FF0000] rounded-sm rotate-45 border-2 border-black flex-shrink-0" />
                    <span>Pop-Art Ewes & Cows watching over your tea.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 bg-[#32CD32] rounded-sm rotate-45 border-2 border-black flex-shrink-0" />
                    <span>
                      "Splatter" chairs and hand-painted charm in every corner.
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 bg-[#87CEEB] rounded-sm rotate-45 border-2 border-black flex-shrink-0" />
                    <span>
                      100% Dog Friendly - paw prints and tail wags guaranteed.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="pt-8 flex gap-8">
                <img
                  src="https://raw.createusercontent.com/0308d12b-19c9-4b79-9593-84479f26a99f/"
                  alt="Highland Cow Mascot"
                  className="w-48 h-48 mascot-cow object-contain"
                />
                <img
                  src="https://raw.createusercontent.com/7d44c88f-fb85-4d26-b923-562bd5d59a60/"
                  alt="Highland Sheep Mascot"
                  className="w-48 h-48 mascot-sheep object-contain hidden lg:block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="font-['Bubblegum_Sans'] text-5xl md:text-7xl mb-6">
              What Our <span className="text-[#FF1493]">Happy</span> Customers
              Say
            </h2>
            <p className="font-['Special_Elite'] text-2xl text-gray-700 max-w-2xl mx-auto">
              Real vibes from real people who've experienced our colorful
              corner!
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="relative bg-[#FFD700] p-8 rounded-[40px] border-4 border-black shadow-[8px_8px_0px_black] rotate-[-2deg] hover:rotate-0 transition-transform">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FFD700] rounded-full border-4 border-black flex items-center justify-center">
                <Heart className="text-[#FF0000] fill-current" size={24} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    size={16}
                    className="fill-[#FF0000] text-[#FF0000]"
                  />
                ))}
              </div>
              <p className="font-['Special_Elite'] text-lg leading-relaxed mb-6">
                "An excellent stop off for a quick scone and coffee. It's always
                friendly and welcoming. The service is excellent and the food
                delicious. Well behaved dogs are welcome too."
              </p>
              <div className="font-['Bubblegum_Sans'] text-xl">
                — Kevin Adamson
              </div>
              <div className="font-['Special_Elite'] text-sm opacity-60">
                Local Guide
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="relative bg-[#87CEEB] p-8 rounded-[40px] border-4 border-black shadow-[8px_8px_0px_black] rotate-[1deg] hover:rotate-0 transition-transform">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#87CEEB] rounded-full border-4 border-black flex items-center justify-center">
                <Heart className="text-[#FF0000] fill-current" size={24} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    size={16}
                    className="fill-[#FF0000] text-[#FF0000]"
                  />
                ))}
              </div>
              <p className="font-['Special_Elite'] text-lg leading-relaxed mb-6 text-white">
                "The cutest little cafe. The most friendly staff, and amazing
                food and drink. What more could you ask for?"
              </p>
              <div className="font-['Bubblegum_Sans'] text-xl text-white">
                — Richard Kelly-Rees
              </div>
              <div className="font-['Special_Elite'] text-sm opacity-80 text-white">
                Local Guide
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="relative bg-[#FF1493] p-8 rounded-[40px] border-4 border-black shadow-[8px_8px_0px_black] rotate-[-1deg] hover:rotate-0 transition-transform">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FF1493] rounded-full border-4 border-black flex items-center justify-center">
                <Heart className="text-white fill-current" size={24} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart key={i} size={16} className="fill-white text-white" />
                ))}
              </div>
              <p className="font-['Special_Elite'] text-lg leading-relaxed mb-6 text-white">
                "Great food, big portions, cheap price, and friendly staff. I
                love the surrounding cosy warm atmosphere. Very pet friendly."
              </p>
              <div className="font-['Bubblegum_Sans'] text-xl text-white">
                — Cheri Choi
              </div>
              <div className="font-['Special_Elite'] text-sm opacity-80 text-white">
                Local Guide
              </div>
            </div>

            {/* Testimonial 4 */}
            <div className="relative bg-[#32CD32] p-8 rounded-[40px] border-4 border-black shadow-[8px_8px_0px_black] rotate-[2deg] hover:rotate-0 transition-transform">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#32CD32] rounded-full border-4 border-black flex items-center justify-center">
                <Heart className="text-[#FF0000] fill-current" size={24} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    size={16}
                    className="fill-[#FF0000] text-[#FF0000]"
                  />
                ))}
              </div>
              <p className="font-['Special_Elite'] text-lg leading-relaxed mb-6">
                "If you are passing through or visiting Moffat, do not miss the
                hot chocolate here! Absolutely delicious ❤️❤️❤️"
              </p>
              <div className="font-['Bubblegum_Sans'] text-xl">
                — Heshani Attanayake
              </div>
              <div className="font-['Special_Elite'] text-sm opacity-60">
                Local Guide
              </div>
            </div>

            {/* Testimonial 5 */}
            <div className="relative bg-white p-8 rounded-[40px] border-4 border-black shadow-[8px_8px_0px_black] rotate-[-1.5deg] hover:rotate-0 transition-transform">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full border-4 border-black flex items-center justify-center">
                <Heart className="text-[#FF1493] fill-current" size={24} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart
                    key={i}
                    size={16}
                    className="fill-[#FF0000] text-[#FF0000]"
                  />
                ))}
              </div>
              <p className="font-['Special_Elite'] text-lg leading-relaxed mb-6">
                "We loved this place ❤️ The design is amazing. The people were so
                friendly and helpful."
              </p>
              <div className="font-['Bubblegum_Sans'] text-xl">— Erika V.</div>
              <div className="font-['Special_Elite'] text-sm opacity-60">
                Verified Customer
              </div>
            </div>

            {/* Testimonial 6 */}
            <div className="relative bg-[#FF0000] p-8 rounded-[40px] border-4 border-black shadow-[8px_8px_0px_black] rotate-[1.5deg] hover:rotate-0 transition-transform">
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FF0000] rounded-full border-4 border-black flex items-center justify-center">
                <Heart className="text-white fill-current" size={24} />
              </div>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Heart key={i} size={16} className="fill-white text-white" />
                ))}
              </div>
              <p className="font-['Special_Elite'] text-lg leading-relaxed mb-6 text-white">
                "What's not to like? Lovely staff, delicious cakes and coffee
                and such a bright, cheerful little cafe. Oh, and it's dog
                friendly!"
              </p>
              <div className="font-['Bubblegum_Sans'] text-xl text-white">
                — Julia Aldred
              </div>
              <div className="font-['Special_Elite'] text-sm opacity-80 text-white">
                Local Guide
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="mt-16 text-center">
            <div className="inline-block px-8 py-4 bg-white border-4 border-black rounded-full font-['Bubblegum_Sans'] text-2xl shadow-[6px_6px_0px_black] rotate-[-2deg]">
              Join Our Happy Place! 🐾❤️☕
            </div>
          </div>
        </div>

        {/* Floating Decorative Hearts */}
        <div className="absolute top-20 left-10 mascot-bounce opacity-20">
          <Heart className="text-[#FF0000] fill-current" size={48} />
        </div>
        <div className="absolute bottom-20 right-10 mascot-sheep opacity-20">
          <Heart className="text-[#FF1493] fill-current" size={64} />
        </div>
      </section>

      {/* Location/Contact */}
      <section id="location" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="font-['Bubblegum_Sans'] text-5xl md:text-7xl">
            Pop in for a <span className="text-[#87CEEB]">Brew</span>?
          </h2>

          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-[#FF0000] via-[#FFD700] to-[#32CD32] rounded-[50px] blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
            <div className="relative bg-white border-8 border-black p-12 rounded-[50px] space-y-8 shadow-[12px_12px_0px_black]">
              <div className="flex flex-col md:flex-row justify-around gap-8 font-['Bubblegum_Sans'] text-3xl">
                <div className="space-y-2">
                  <p className="text-[#FF1493]">Mon - Sat</p>
                  <p>9:00 AM - 4:30 PM</p>
                </div>
                <div className="w-px h-20 bg-black/10 hidden md:block" />
                <div className="space-y-2">
                  <p className="text-[#32CD32]">Sunday</p>
                  <p>10:00 AM - 4:00 PM</p>
                </div>
              </div>

              <div className="pt-8 border-t-2 border-dashed border-black/20">
                <p className="font-['Special_Elite'] text-2xl mb-6">
                  65 High St, Moffat DG10 9HG, UK
                </p>
                <div className="flex justify-center gap-6">
                  <div className="px-6 py-3 bg-[#FFD700] rounded-full border-2 border-black font-['Bubblegum_Sans'] text-xl rotate-[-2deg]">
                    Dog Friendly 🐾
                  </div>
                  <div className="px-6 py-3 bg-[#87CEEB] rounded-full border-2 border-black font-['Bubblegum_Sans'] text-xl rotate-[2deg]">
                    Takeaway Available
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Note */}
            <div className="absolute -top-10 -left-10 md:-left-20 w-48 h-48 bg-[#FF0000] p-6 rounded-md shadow-2xl rotate-[-15deg] flex flex-col items-center justify-center border-2 border-black/20 sticker-pulse">
              <span className="font-['Bubblegum_Sans'] text-white text-3xl leading-tight">
                CASH ONLY!
              </span>
              <span className="font-['Special_Elite'] text-white text-xs mt-2 text-center opacity-80">
                Cash point 2 mins down the road!
              </span>
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="pt-20">
            <h3 className="font-['Bubblegum_Sans'] text-4xl md:text-6xl mb-8 text-[#FF1493]">
              Find Us on the Map!
            </h3>

            {/* Map Container with Rainbow Splatter Border */}
            <div className="relative max-w-5xl mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#FF0000] via-[#FFD700] to-[#87CEEB] rounded-[60px] rotate-[-1deg] -z-10 shadow-2xl" />
              <div className="relative bg-white p-6 md:p-8 rounded-[50px] border-8 border-black shadow-[10px_10px_0px_black] rotate-[0.5deg]">
                <div
                  className="relative w-full"
                  style={{
                    paddingBottom: "56.25%",
                    borderRadius: "30px",
                    overflow: "hidden",
                  }}
                >
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2269.3743879540143!2d-3.4472649231448655!3d55.334009972932044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487d515fb737b3ab%3A0x32f2f90bc0261707!2sMutchies%20Munchies!5e0!3m2!1sen!2sin!4v1774890598955!5m2!1sen!2sin"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      border: 0,
                    }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Contact Cards Below Map */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-[#FFD700] p-6 rounded-[30px] border-4 border-black shadow-[4px_4px_0px_black] rotate-[-1deg]">
                    <div className="font-['Bubblegum_Sans'] text-2xl text-black mb-2 flex items-center gap-2">
                      <MapPin size={24} className="text-[#FF0000]" />
                      Address
                    </div>
                    <div className="font-['Special_Elite'] text-lg text-black/90">
                      65 High St, Moffat
                      <br />
                      DG10 9HG, United Kingdom
                    </div>
                  </div>

                  <div className="bg-[#87CEEB] p-6 rounded-[30px] border-4 border-black shadow-[4px_4px_0px_black] rotate-[1deg]">
                    <div className="font-['Bubblegum_Sans'] text-2xl text-black mb-2 flex items-center gap-2">
                      <Phone size={24} className="text-[#FF0000]" />
                      Call Us
                    </div>
                    <div className="font-['Special_Elite'] text-lg text-black/90">
                      +44 1683 221211
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Heart Decorations */}
              <Heart className="absolute -top-6 -right-6 text-[#FF0000] fill-current w-12 h-12 mascot-bounce" />
              <Heart
                className="absolute -bottom-6 -left-6 text-[#FF1493] fill-current w-10 h-10 mascot-sheep"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
          </div>
        </div>
      </section>

      <RainbowFooter />

      {/* Global Animations */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Bubblegum+Sans&family=Special+Elite&family=Quicksand:wght@400;700&display=swap');
        
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }

        @keyframes sheep-float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0) rotate(12deg); }
          50% { transform: translateY(-10px) rotate(15deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1) rotate(-15deg); }
          50% { transform: scale(1.05) rotate(-12deg); }
        }

        .mascot-cow { animation: float 4s ease-in-out infinite; }
        .mascot-sheep { animation: sheep-float 5s ease-in-out infinite; }
        .mascot-bounce { animation: bounce 2s ease-in-out infinite; }
        .sticker-pulse { animation: pulse 3s ease-in-out infinite; }

        html { scroll-behavior: smooth; }
        body { margin: 0; font-family: 'Quicksand', sans-serif; background-color: #fcfaf7; }
      `}</style>
    </div>
  );
}
