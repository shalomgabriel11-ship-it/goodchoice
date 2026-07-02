import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { ALL_MENU } from "../data";
import { MenuItem } from "../types";
import { MenuCard } from "../components/MenuCard";
import { DishDrawer } from "../components/DishDrawer";
import { FloatingVideoPlayer } from "../components/FloatingVideoPlayer";
import {
  CustomIcon,
  IconClock,
  IconList,
  IconDineIn,
  IconScooter,
  IconCatering,
  Stars,
  IconMapPin,
  IconPhone,
  IconWA,
  IconStar,
  IconShield,
  IconUsers
} from "../components/Icons";
import { Btn, FloatingWA } from "../components/Layout";
import { Testimonials } from "@/components/ui/demo";

// Mapping of custom badge texts for the featured items
const featuredBadges: Record<number, string> = {
  3: "AFYA",
  18: "MAALUM",
  22: "UTAMU",
  29: "KIKUNDI",
  58: "SHARING"
};

// Custom high-fidelity line-art icon renderer for the 5 featured dishes
const DishLineIcon: React.FC<{ id: number; className?: string }> = ({ id, className = "w-14 h-14" }) => {
  if (id === 3) {
    // Ugali lishe mbogamboga (Bowl with steam and greens)
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 16c1-2 1-4 0-6M32 14c1-2 1-4 0-6M40 16c1-2 1-4 0-6" stroke="#C1272D" strokeWidth="2" />
        <path d="M12 28h40c0 14-8 22-20 22S12 42 12 28z" />
        <path d="M8 28h48" />
        <path d="M18 28c3-4 6-4 8 0" stroke="#C1272D" />
        <path d="M38 28c3-4 6-4 8 0" />
      </svg>
    );
  }
  if (id === 18) {
    // Biriani Ng'ombe (Aromatic Rice dome with spices)
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 12c1-2 1-4 0-6" stroke="#C1272D" strokeWidth="2" />
        <path d="M16 36c0-12 10-18 16-18s16 6 16 18H16z" />
        <path d="M8 44c0 4 12 6 24 6s24-2 24-6H8z" />
        <path d="M6 44h52" />
        <circle cx="28" cy="28" r="1.5" fill="#C1272D" stroke="none" />
        <circle cx="36" cy="26" r="1.5" fill="#C1272D" stroke="none" />
        <circle cx="32" cy="32" r="1.5" fill="#C1272D" stroke="none" />
      </svg>
    );
  }
  if (id === 29) {
    // Kuku mzima kienyeji (Whole chicken line-art)
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 46h52M12 46c0 6 10 8 20 8s20-2 20-8" />
        <path d="M18 34c0-10 10-14 14-14s14 4 14 14H18z" />
        <path d="M44 34c4-1 8 2 8 6s-2 8-6 8h-4" />
        <circle cx="50" cy="46" r="2.5" />
        <circle cx="54" cy="42" r="2.5" />
        <path d="M26 26c1-2 3-2 4 0" stroke="#C1272D" />
        <path d="M34 25c1-2 3-2 4 0" stroke="#C1272D" />
      </svg>
    );
  }
  if (id === 22) {
    // Mchemsho Nyama (Cooking pot with steam)
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 12c1-2 1-4 0-6M38 12c1-2 1-4 0-6" stroke="#C1272D" strokeWidth="2" />
        <path d="M10 28H6v10h4M54 28h4v10h-4" />
        <path d="M30 16h4v3h-4z" />
        <path d="M16 22l16-3 16 3H16z" />
        <path d="M14 26h36v20c0 4-4 8-8 8H22c-4 0-8-4-8-8V26z" />
      </svg>
    );
  }
  if (id === 58) {
    // Visinia Platter (Grand sharing platter)
    return (
      <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="24" />
        <circle cx="32" cy="32" r="21" stroke="#C1272D" strokeDasharray="3 3" strokeWidth="1" />
        <path d="M32 11v18M32 32l15 11M32 32L17 43" />
        <circle cx="32" cy="32" r="5" />
        <circle cx="25" cy="22" r="2" fill="currentColor" stroke="none" />
        <circle cx="39" cy="22" r="2" fill="currentColor" stroke="none" />
        <circle cx="32" cy="44" r="2" fill="#C1272D" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="20" />
      <path d="M20 32h24M32 20v24" />
    </svg>
  );
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { cart, addToCart, triggerOrder } = useCart();
  const [drawer, setDrawer] = useState<MenuItem | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const scrollLeft = carouselRef.current.scrollLeft;
    const width = carouselRef.current.offsetWidth;
    const cardWidth = carouselRef.current.querySelector(".snap-center")?.getBoundingClientRect().width || 280;
    const newIndex = Math.round(scrollLeft / (cardWidth + 16));
    setActiveIndex(Math.min(4, Math.max(0, newIndex)));
  };

  const scrollToCard = (index: number) => {
    if (!carouselRef.current) return;
    const cardWidth = carouselRef.current.querySelector(".snap-center")?.getBoundingClientRect().width || 280;
    carouselRef.current.scrollTo({
      left: index * (cardWidth + 16),
      behavior: "smooth"
    });
    setActiveIndex(index);
  };

  const openVideo = () => setVideoOpen(true);

  const partners = [
    {
      name: "Coca‑Cola",
      bg: "#CC0000",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <style>{`@import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');`}</style>
          </defs>
          <rect width="120" height="44" rx="6" fill="#CC0000"/>
          <path d="M8 28 Q30 18 60 26 Q90 34 112 24" stroke="rgba(255,255,255,0.25)" strokeWidth="6" fill="none" strokeLinecap="round"/>
          <text x="60" y="28" textAnchor="middle" fontFamily="Georgia,serif" fontSize="17" fontStyle="italic" fontWeight="bold" fill="#fff" letterSpacing="-0.5">Coca-Cola</text>
          <path d="M20 33 Q60 36 100 33" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="none"/>
        </svg>
      )
    },
    {
      name: "Pepsi",
      bg: "#003087",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="44" rx="6" fill="#003087"/>
          <circle cx="20" cy="22" r="14" fill="#003087" stroke="#003087" strokeWidth="0"/>
          <path d="M6 22 Q13 14 20 22 Q13 30 6 22z" fill="#CC0000"/>
          <path d="M20 8 Q28 14 28 22 Q28 30 20 36 Q12 30 12 22 Q12 14 20 8z" fill="#CC0000"/>
          <path d="M34 22 Q20 16 6 22" stroke="#fff" strokeWidth="1.5" fill="none"/>
          <text x="72" y="27" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="16" fontWeight="900" fill="#fff" letterSpacing="1">PEPSI</text>
        </svg>
      )
    },
    {
      name: "Asas",
      bg: "#006633",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="44" rx="6" fill="#006633"/>
          <polygon points="20,8 22.6,16 31,16 24.2,21 26.8,29 20,24 13.2,29 15.8,21 9,16 17.4,16" fill="#FFD700"/>
          <text x="72" y="28" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="17" fontWeight="900" fill="#FFD700" letterSpacing="2">ASAS</text>
          <rect x="40" y="32" width="64" height="1.5" rx="1" fill="rgba(255,215,0,0.35)"/>
        </svg>
      )
    },
    {
      name: "Meat King",
      bg: "#1a0000",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="44" rx="6" fill="#1a0000"/>
          <rect x="0" y="0" width="120" height="44" rx="6" fill="none" stroke="#8B0000" strokeWidth="1.5"/>
          <path d="M10 34 L14 20 L20 28 L25 16 L30 28 L36 20 L40 34z" fill="#8B0000" stroke="#cc2200" strokeWidth="0.8"/>
          <line x1="10" y1="34" x2="40" y2="34" stroke="#cc2200" strokeWidth="1.5"/>
          <text x="76" y="21" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="10" fontWeight="900" fill="#cc3300" letterSpacing="1.5">MEAT</text>
          <text x="76" y="34" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="11" fontWeight="900" fill="#fff" letterSpacing="2">KING</text>
        </svg>
      )
    },
    {
      name: "Mahakama Kuu",
      bg: "#0B1F45",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="44" rx="6" fill="#0B1F45"/>
          <rect x="0" y="0" width="120" height="44" rx="6" fill="none" stroke="#c9922a" strokeWidth="1"/>
          <rect x="8" y="28" width="3" height="10" fill="#c9922a"/>
          <rect x="13" y="24" width="3" height="14" fill="#c9922a"/>
          <rect x="18" y="24" width="3" height="14" fill="#c9922a"/>
          <rect x="23" y="28" width="3" height="10" fill="#c9922a"/>
          <polygon points="15.5,14 25.5,24 5.5,24" fill="#c9922a" opacity="0.9"/>
          <rect x="4" y="38" width="26" height="2.5" rx="1" fill="#c9922a"/>
          <text x="76" y="21" textAnchor="middle" fontFamily="Georgia,serif" fontSize="9" fontWeight="bold" fill="#c9922a" letterSpacing="0.5">MAHAKAMA</text>
          <text x="76" y="34" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10" fontWeight="bold" fill="#fff" letterSpacing="1">KUU</text>
        </svg>
      )
    },
    {
      name: "Fresh Juice",
      bg: "#E85D04",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="44" rx="6" fill="#E85D04"/>
          <circle cx="20" cy="22" r="14" fill="#FB923C" stroke="#EA580C" strokeWidth="0.8"/>
          <circle cx="20" cy="22" r="10" fill="#FED7AA" stroke="#FB923C" strokeWidth="0.6"/>
          <line x1="20" y1="12" x2="20" y2="32" stroke="#EA580C" strokeWidth="0.8"/>
          <line x1="10" y1="22" x2="30" y2="22" stroke="#EA580C" strokeWidth="0.8"/>
          <line x1="13" y1="15" x2="27" y2="29" stroke="#EA580C" strokeWidth="0.6"/>
          <line x1="13" y1="29" x2="27" y2="15" stroke="#EA580C" strokeWidth="0.6"/>
          <path d="M20 8 Q25 4 26 7 Q22 6 20 8z" fill="#16A34A"/>
          <text x="76" y="20" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="10" fontWeight="900" fill="#fff" letterSpacing="1">FRESH</text>
          <text x="76" y="33" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="10" fontWeight="900" fill="#fff" letterSpacing="1">JUICE</text>
        </svg>
      )
    },
    {
      name: "Azam Food",
      bg: "#003F8A",
      logo: (
        <svg viewBox="0 0 120 44" width="88" height="32" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="44" rx="6" fill="#003F8A"/>
          <path d="M10 36 L20 10 L30 36z" fill="none" stroke="#FFD700" strokeWidth="2.5" strokeLinejoin="round"/>
          <line x1="14" y1="28" x2="26" y2="28" stroke="#FFD700" strokeWidth="2"/>
          <text x="76" y="20" textAnchor="middle" fontFamily="'Arial Black',Arial,sans-serif" fontSize="12" fontWeight="900" fill="#FFD700" letterSpacing="2">AZAM</text>
          <text x="76" y="34" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="9" fontWeight="bold" fill="rgba(255,255,255,0.8)" letterSpacing="3">FOOD</text>
        </svg>
      )
    }
  ];

  const doublePartners = [...partners, ...partners];

  return (
    <div className="pt-[64px] pb-[60px] md:pb-0">
      {/* HERO SECTION */}
      <section className="relative min-h-[calc(100vh-64px)] bg-obs flex flex-col md:flex-row items-center hero-pattern overflow-hidden px-4 md:px-0">
        <div className="w-full md:w-[55%] md:pl-[80px] z-10 py-12 md:py-0">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="font-sans text-[11px] text-[#10b981] tracking-widest uppercase font-bold">
              Open Now · 7:00 AM – 10:00 PM Daily
            </span>
          </div>
          <div className="flex items-center gap-2 font-sans text-[11.5px] text-[#dc2626] tracking-[0.25em] uppercase font-bold mb-4">
            Mbeya City, Tanzania <Stars n={3} />
          </div>
          
          <div className="relative mb-6 select-none">
            {/* Giant Background Editorial Text */}
            <div className="absolute top-[-30px] md:top-[-75px] left-[-10px] md:left-[-35px] font-serif text-[74px] md:text-[180px] leading-none pointer-events-none tracking-tight select-none z-0 flex items-baseline">
              <span className="text-[#111827]/[0.035] font-light font-serif">The</span>
              <span className="text-[#dc2626]/[0.035] italic ml-4 font-serif font-normal">Best</span>
            </div>
            
            {/* Foreground Brand Header */}
            <h1 className="font-serif text-[42px] md:text-[84px] font-light leading-[1.02] text-[#111827] relative z-10 tracking-tight">
              <span className="italic text-[#dc2626] font-normal">Choice</span> for
              <br />
              Tanzanian
              <br />
              Cuisine
            </h1>
          </div>

          <p className="font-sans text-[13px] md:text-[15px] text-[#111827]/60 font-light leading-relaxed max-w-[460px] mb-8">
            From hearty Pilau Pambe to grand Kisinia platters — authentic traditional Tanzanian cooking with catering for
            events of all sizes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-center mb-8">
            <StatefulButton
              onClick={triggerOrder}
              loadingText="Inafungua..."
              successText="Tayari!"
              className="inline-flex items-center justify-center gap-2 h-[50px] px-6 bg-[#10b981] text-white rounded-[4px] font-sans text-[12px] font-bold uppercase tracking-wider hover:bg-[#059669] transition-all w-full sm:w-auto shadow-md select-none"
            >
              <IconWA size={18} />
              Order on WhatsApp
            </StatefulButton>
            <Btn variant="outline" className="h-[50px] text-[12px] w-full sm:w-auto rounded-[4px] border-[#dc2626] text-[#dc2626] hover:bg-[#dc2626] hover:text-white" onClick={() => navigate("/menu")}>
              <IconList size={15} /> View Menu
            </Btn>
            
            {/* VIDEO PLAY BUTTON */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={openVideo}
                className="relative w-[50px] h-[50px] shrink-0 rounded-full"
                aria-label="Watch our video"
              >
                <span className="play-ring" />
                <span className="play-btn-inner">
                  <svg width="18" height="18" viewBox="0 0 24 24" className="fill-[#dc2626]">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </button>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#dc2626] md:hidden" onClick={openVideo}>Watch Tour</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-sans text-[11px]">
            <div className="flex items-center gap-1.5">
              <Stars />
              <span className="text-[#111827]/50 flex items-center gap-1 font-semibold">
                4.8 · Chakula ni kitamu sanaaaaa{" "}
                <CustomIcon symbol="🔥" size={13} cl="text-[#dc2626] inline-block align-middle" />
              </span>
            </div>
            <span className="text-gray-200 hidden md:inline">|</span>
            <span className="text-[#10b981] flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px]">
              <IconShield size={13} /> Halal Certified
            </span>
          </div>
        </div>

        {/* Desktop hero visual */}
        <div className="hidden md:flex w-[45%] h-full absolute right-0 top-0 items-center justify-center">
          <div className="relative w-[500px] h-[500px] flex items-center justify-center">
            {/* Concentric Design Rings representing a modern Plate Outline */}
            <div className="absolute w-[460px] h-[460px] rounded-full border border-[#dc2626]/10" />
            <div className="absolute w-[360px] h-[360px] rounded-full border border-[#dc2626]/8" />
            <div className="absolute w-[280px] h-[280px] rounded-full border border-[#dc2626]/5" />
            
            {/* Big custom outline cooking pot/bowl matching the screenshot */}
            <div className="relative z-10 flex flex-col items-center justify-center">
              <svg width="220" height="220" viewBox="0 0 120 120" className="text-[#dc2626]/90 filter drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                {/* Steam top T-Shape */}
                <path d="M60,20 L60,10" strokeWidth="5" />
                <path d="M52,10 L68,10" strokeWidth="5" />
                
                {/* Trapezoid Lid */}
                <path d="M40,36 L80,36" strokeWidth="4" />
                <path d="M48,24 L72,24" strokeWidth="4" />
                <path d="M48,24 L40,36" strokeWidth="4" />
                <path d="M72,24 L80,36" strokeWidth="4" />
                
                {/* Pot Rim */}
                <path d="M22,48 L98,48" strokeWidth="5.5" />
                
                {/* Semicircle Bowl base */}
                <path d="M26,48 C26,85 94,85 94,48" strokeWidth="5.5" />
              </svg>
            </div>

            {/* Logo badge */}
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md border border-gray-150 rounded-[8px] px-5 py-3.5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.06)] z-20">
              <div className="flex justify-center mb-1.5">
                <Stars n={3} />
              </div>
              <div className="font-serif text-[15px] text-[#111827] font-semibold tracking-wide italic">Good Choice</div>
              <div className="font-sans text-[8px] text-gray-500 uppercase tracking-[0.25em] font-bold mt-0.5">Restaurant</div>
            </div>
          </div>
        </div>

        {/* Mobile visual */}
        <div className="md:hidden w-[130px] h-[130px] rounded-full border border-[#dc2626]/20 bg-white shadow-md flex items-center justify-center mx-auto mt-2 mb-8">
          <svg width="64" height="64" viewBox="0 0 120 120" className="text-[#dc2626]" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M60,20 L60,10" strokeWidth="5" />
            <path d="M52,10 L68,10" strokeWidth="5" />
            <path d="M40,36 L80,36" strokeWidth="4.5" />
            <path d="M48,24 L72,24" strokeWidth="4.5" />
            <path d="M48,24 L40,36" strokeWidth="4.5" />
            <path d="M72,24 L80,36" strokeWidth="4.5" />
            <path d="M22,48 L98,48" strokeWidth="6" />
            <path d="M26,48 C26,85 94,85 94,48" strokeWidth="6" />
          </svg>
        </div>
      </section>

      {/* SERVICES STRIP */}
      <div className="w-full bg-obs2 border-y border-obs3 overflow-x-auto no-scrollbar py-5">
        <div className="flex w-max md:w-full md:justify-center divide-x divide-obs3">
          {[
            { t: "Dine-In", s: "Comfortable seating daily", ic: <IconDineIn size={28} cl="text-ochre shrink-0" /> },
            { t: "Fast Delivery", s: "Order on WhatsApp", ic: <IconScooter size={28} cl="text-ochre shrink-0" /> },
            { t: "Event Catering", s: "All event sizes", ic: <IconCatering size={28} cl="text-ochre shrink-0" /> },
            { t: "Open Every Day", s: "7AM – 10PM always", ic: <IconClock size={28} cl="text-ochre shrink-0" /> }
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3.5 px-6 md:px-14 shrink-0">
              {a.ic}
              <div>
                <div className="font-sans font-bold text-[11px] text-ochre2 uppercase tracking-wide">{a.t}</div>
                <div className="font-sans text-[10px] text-cream/35 uppercase tracking-widest">{a.s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PARTNERS MARQUEE */}
      <div className="bg-obs2 border-b border-obs3 py-[18px] w-full">
        <div className="text-center mb-3">
          <span className="font-sans text-[9px] font-700 text-terra/50 uppercase tracking-[0.22em]">
            Trusted by · Inaaminiwa na
          </span>
        </div>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {doublePartners.map((p, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 px-5 shrink-0">
                <div className="rounded-[8px] overflow-hidden opacity-82 hover:opacity-100 transition-opacity filter brightness-[1.05] saturate-[1.1]">
                  {p.logo}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURED TODAY CAROUSEL */}
      <section className="bg-[#FAF7F2] py-16 md:py-20 px-4 md:px-12 text-[#111827] border-y border-gray-150/80 animate-[fadeIn_0.5s_ease-out]">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-sans text-[#C1272D] text-[11px] font-extrabold tracking-[0.25em] uppercase block mb-2">
                Leo Tunapendekeza
              </span>
              <h2 className="font-serif text-[32px] md:text-[44px] font-extrabold text-[#111827] leading-tight">
                Featured <span className="italic text-[#C1272D] font-normal">Today</span>
              </h2>
            </div>
            <Link
              to="/menu"
              className="font-sans text-[11px] font-extrabold text-[#C1272D] uppercase tracking-widest border-b-2 border-[#C1272D]/20 pb-0.5 hover:border-[#C1272D] transition-colors whitespace-nowrap align-self-start sm:align-self-auto"
            >
              View Full Menu →
            </Link>
          </div>

          {/* Carousel container */}
          <div 
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar gap-5 pb-4 -mx-4 px-4 lg:mx-0 lg:px-0 lg:overflow-visible lg:grid lg:grid-cols-5"
          >
            {[3, 18, 22, 29, 58].map((id) => {
              const item = ALL_MENU.find(x => x.id === id);
              if (!item) return null;

              const badgeText = featuredBadges[id] || item.badge || "SPECIAL";
              const cartItem = cart.find(c => c.id === item.id);
              const qtyInCart = cartItem ? cartItem.qty : 0;

              return (
                <div
                  key={item.id}
                  onClick={() => setDrawer(item)}
                  className="snap-center shrink-0 w-[285px] sm:w-[315px] lg:w-auto bg-white rounded-[24px] border border-gray-200/80 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_16px_40px_rgba(193,39,45,0.06)] hover:border-[#C1272D]/20 transition-all duration-350 relative flex flex-col justify-between h-[360px] group select-none cursor-pointer"
                >
                  {/* Top Badges / Row */}
                  <div className="flex justify-between items-center w-full mb-4">
                    <span className="bg-white border border-[#C1272D]/30 text-[#C1272D] text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full select-none">
                      {badgeText}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 font-sans flex items-center gap-1">
                      🕒 {item.time}m
                    </span>
                  </div>

                  {/* Icon Representation */}
                  <div className="flex-1 flex flex-col justify-center items-start">
                    <div className="w-18 h-18 rounded-full bg-[#FAF7F2] flex items-center justify-center text-[#111827] mb-4 group-hover:scale-105 group-hover:bg-[#C1272D]/5 group-hover:text-[#C1272D] transition-all duration-300">
                      <DishLineIcon id={item.id} className="w-11 h-11" />
                    </div>

                    {/* Metadata, Name & Short Desc */}
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-gray-400 mb-1 block font-sans">
                      {item.cat}
                    </span>
                    <h3 className="font-serif text-[18px] font-extrabold text-[#111827] group-hover:text-[#C1272D] transition-colors leading-tight line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed font-sans line-clamp-2 mt-1 pr-4">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom Price & Add to Cart Column */}
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-100">
                    <div className="flex flex-col">
                      <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">BEI YETU</span>
                      <span className="font-mono text-[14.5px] font-extrabold text-[#C1272D] tabular-nums tracking-tight">
                        TZS {item.price.toLocaleString()}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(item);
                      }}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
                        qtyInCart > 0
                          ? "bg-[#10b981] text-white shadow-[#10b981]/20 scale-105"
                          : "bg-[#C1272D] text-white shadow-[#C1272D]/10 hover:bg-[#b91c1c] hover:scale-105 active:scale-95"
                      }`}
                      title="Ongeza Kwenye Toroli"
                    >
                      {qtyInCart > 0 ? (
                        <span className="text-xs font-sans font-bold">{qtyInCart}</span>
                      ) : (
                        <span className="text-sm font-bold">+</span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Carousel Dot Indicators for Mobile / Tablet */}
          <div className="flex justify-center gap-1.5 mt-6 lg:hidden">
            {[0, 1, 2, 3, 4].map((index) => (
              <button
                key={index}
                onClick={() => scrollToCard(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-[#C1272D] w-5"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="bg-obs py-16 md:py-24 px-4 md:px-12 border-t border-obs3">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
              Haraka na Rahisi
            </span>
            <h2 className="font-serif text-[32px] md:text-[44px] text-cream">
              How to <span className="italic text-ochre">Order</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                n: "01",
                icon: "📱",
                t: "Piga Simu / WhatsApp",
                d: "Send us a message on WhatsApp or call 0714 747 693 to place your order."
              },
              {
                n: "02",
                icon: "🍽️",
                t: "Chagua Chakula",
                d: "Tell us what you'd like from the menu — we'll confirm availability and price."
              },
              {
                n: "03",
                icon: "💳",
                t: "Lipa na Lipa",
                d: "Pay on delivery (cash), M-Pesa, or confirm your dine-in reservation."
              },
              {
                n: "04",
                icon: "🚗",
                t: "Pokea au Kuja",
                d: "We deliver to Mbeya City or you can dine in. Catering requires 24hr notice."
              }
            ].map((s, i) => (
              <div key={i} className="relative">
                <div className="mb-4">
                  <CustomIcon symbol={s.icon} size={36} cl="text-ochre" />
                </div>
                <div className="font-sans text-[10px] text-ochre font-bold mb-1">{s.n}</div>
                <h3 className="font-serif text-[18px] text-cream mb-2">{s.t}</h3>
                <p className="font-sans text-[12px] text-cream/45 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <StatefulButton
              onClick={triggerOrder}
              loadingText="Inajiandaa..."
              successText="Tayari!"
              className="inline-flex items-center gap-2 h-[52px] px-8 bg-[#25d366] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider hover:bg-[#22c35e] transition-all shadow-lg select-none"
            >
              <IconWA size={18} /> Order Now on WhatsApp
            </StatefulButton>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-obs2 py-14 border-y border-obs3 overflow-hidden">
        <div className="flex md:grid md:grid-cols-4 w-max md:w-full overflow-x-auto no-scrollbar divide-x divide-obs3 max-w-[1200px] mx-auto px-4 md:px-0">
          {[
            { ic: "👥", t: "Happy Customers", v: "2,500+", s: "Instagram community" },
            { ic: "📸", t: "Food Posts", v: "850+", s: "Active since day one" },
            { ic: "🌟", t: "Google Rating", v: "4.8★", s: "Chakula ni kitamu sana" },
            { ic: "📅", t: "Open Daily", v: "7 days", s: "Mon to Sun, always" }
          ].map((s, i) => (
            <div key={i} className="px-8 md:px-10 shrink-0 text-center md:text-left">
              <div className="mb-4 flex justify-center md:justify-start">
                <CustomIcon symbol={s.ic} size={36} cl="text-ochre" />
              </div>
              <div className="font-sans text-[10px] font-bold text-ochre uppercase tracking-widest mb-1">{s.t}</div>
              <div className="font-serif text-[36px] text-cream leading-none mb-1">{s.v}</div>
              <div className="font-sans text-[11px] text-cream/40">{s.s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-12 md:py-20 px-4 md:px-12 border-t border-obs3 overflow-hidden" id="good-choice-reviews-area">
        <Testimonials />
      </section>

      {/* CATERING PROMO */}
      <section className="bg-obs2 border-t border-obs3 py-16 px-4 md:px-12">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-3">
              Huduma ya Matukio
            </span>
            <h2 className="font-serif text-[32px] md:text-[48px] text-cream mb-4">
              We <span className="italic text-ochre">Cater</span> Your Events
            </h2>
            <p className="font-sans text-[14px] text-cream/55 leading-relaxed mb-6 max-w-[480px]">
              From family gatherings to corporate events, weddings, and community functions — Good Choice handles catering
              for 20 to 1,000+ guests. Traditional Tanzanian cuisine, delivered fresh.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://wa.me/message/OXKTOKYS2L7NC1?text=Nataka%20kujua%20kuhusu%20catering"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-[48px] px-6 bg-[#25d366] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider hover:bg-[#22c35e] transition-colors"
              >
                <IconWA size={16} />
                Get a Quote
              </a>
              <Btn variant="outline" className="h-[48px]" onClick={() => navigate("/catering")}>
                Learn More
              </Btn>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0 w-full md:w-auto">
            {[
              { ic: "🎉", t: "Weddings", d: "Up to 1,000 guests" },
              { ic: "🏢", t: "Corporate", d: "Business events" },
              { ic: "🕌", t: "Ramadan Iftari", d: "Community events" },
              { ic: "👨‍👩‍👧‍👦", t: "Family Events", d: "Any size gathering" }
            ].map((s, i) => (
              <div
                key={i}
                className="bg-obs border border-obs3 rounded-[14px] p-4 flex flex-col items-center text-center hover:border-ochre/40 transition-colors"
              >
                <div className="mb-2">
                  <CustomIcon symbol={s.ic} size={32} cl="text-ochre" />
                </div>
                <div className="font-sans text-[12px] font-bold text-cream">{s.t}</div>
                <div className="font-sans text-[10px] text-cream/40 mt-0.5">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAP VIEWPORT */}
      <section className="bg-cream2 pt-8 pb-0">
        <div className="max-w-[1200px] mx-auto px-4 md:px-12 mb-8">
          <div className="bg-obs2 rounded-[14px] px-6 text-cream/70 font-sans text-[13px] border border-obs3 shadow-xl divide-y divide-obs3">
            {[
              ["Location", "Mbeya Mjini, karibu na Mahakama Kuu", "text-cream"],
              ["Delivery Area", "Mbeya City Center", "text-cream"],
              ["Delivery Charge", "TZS 2,000 – 5,000 (depends on distance)", "text-cream"],
              ["Minimum Order", "TZS 5,000", "text-cream"],
              ["Payment", "Cash · M-Pesa · Tigo Pesa", "text-teal"]
            ].map(([l, v, c]) => (
              <div key={l} className="flex justify-between py-3.5 gap-4">
                <span className="shrink-0">{l}</span>
                <span className={`font-semibold text-right ${c}`}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-[380px] md:h-[420px] bg-[#050505] relative overflow-hidden flex flex-col justify-end border-b border-obs3">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.679034763085!2d33.4581995!3d-8.9094014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19009f91cb65105d%3A0x53a8a20c7a342d04!2sGood%20Choice%20Restaurant!5e0!3m2!1sen!2stz!4v1700000000000!5m2!1sen!2stz"
            className="absolute inset-0 w-full h-full border-0"
            style={{ filter: "grayscale(10%) contrast(1.05)", opacity: 0.9 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Good Choice Location Map"
          />
          <div className="w-full bg-obs2/95 border-t border-obs3 backdrop-blur-md z-10 relative">
            <div className="max-w-[1200px] mx-auto px-4 md:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                ["Status", "Open Now", "text-teal", true],
                ["Hours", "7:00 AM – 10:00 PM", "text-cream", false],
                ["Open", "Mon – Sun, Daily", "text-cream", false],
                ["Call Us", "0714 747 693", "text-ochre", false]
              ].map(([l, v, c, pulse]) => (
                <div key={l as string}>
                  <div className="font-sans text-[9px] text-cream/35 uppercase tracking-widest font-bold mb-1">
                    {l as string}
                  </div>
                  <div className={`font-sans text-[13px] font-semibold ${c as string} flex items-center gap-1.5`}>
                    {pulse && <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />}
                    {v as string}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FloatingWA />

      {/* DISH ACTION DRAWER */}
      {drawer && <DishDrawer item={drawer} onClose={() => setDrawer(null)} />}

      {/* TOUR VIDEO MODAL */}
      {videoOpen && (
        <FloatingVideoPlayer src="https://www.instagram.com/reel/DaAMYsdMEpB/" onClose={() => setVideoOpen(false)} />
      )}
    </div>
  );
};
export default Home;
