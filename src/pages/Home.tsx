import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { ALL_MENU } from "../data";
import { MenuItem } from "../types";
import { MenuCard } from "../components/MenuCard";
import { DishDrawer } from "../components/DishDrawer";
import { FloatingVideoPlayer } from "../components/FloatingVideoPlayer";
import { SafeVideo } from "../components/SafeVideo";
import { motion, AnimatePresence } from "motion/react";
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

const HERO_SLIDES = [
  {
    id: 59,
    name: "Family Combo Box",
    price: 150000,
    desc: "Platter kubwa sana inayotosha watu 10 hadi 15. Inajumuisha wali, pilau, kuku kienyeji wawili, nyama choma, ndizi na soda.",
    image: "https://lh3.googleusercontent.com/d/14nDQNwPAHV1eYji7KYq22tkNuFs3jhKy",
    badge: "Family Special",
    emoji: "🎉",
    cat: "Ofa Maalum"
  },
  {
    id: 1,
    name: "Ugali Kisamvu na Samaki",
    price: 3000,
    desc: "Ugali mtamu moto unaosindikizwa na mboga za majani safi, kisamvu kilichopikwa kwa nazi, na samaki.",
    image: "https://lh3.googleusercontent.com/d/1xZbgZHpH1TfJemQQ5RLfYaAq3PlTo0IJ",
    badge: "Traditional",
    emoji: "🥣",
    cat: "Mchana & Usiku"
  },
  {
    id: 58,
    name: "Visinia Platter",
    price: 30000,
    desc: "Mchanganyiko maalum wa nyama ya choma, pilau pambe, viazi, na kachumbari safi.",
    image: "https://lh3.googleusercontent.com/d/1LsS7JI5VtXf4S9N4s6drq9A3AnKmHH1o",
    badge: "Sharing Platter",
    emoji: "🫕",
    cat: "Ofa Maalum"
  },
  {
    id: 19,
    name: "Biriani la Foil",
    price: 10000,
    desc: "Biriani ya kiwango cha juu ikiandaliwa na kuku robo wa kisasa mwenye viungo vya kutosha kwenye foil.",
    image: "https://lh3.googleusercontent.com/d/1y8oem5J7Xu_rwOoSoP27ddwFm__BCJBk",
    badge: "Bestseller",
    emoji: "🍛",
    cat: "Biriani Special"
  },
  {
    id: 42,
    name: "Chips Vuruga Mishikaki",
    price: 10000,
    desc: "Chips zilizovurugwa kwa mchuzi mnene, mishikaki and vipande vya soseji safi.",
    image: "https://lh3.googleusercontent.com/d/1Jnej4G6SzXQOEWNTGtU7ysLdDhlWJiip",
    badge: "Chaguo la Vijana",
    emoji: "🍲",
    cat: "Chips & Snacks"
  },
  {
    id: 38,
    name: "Samaki wa Kukaanga",
    price: 20000,
    desc: "Samaki mzima mkubwa aliyekaangwa vizuri kwa mafuta safi hadi kuwa mkavu na mtamu.",
    image: "https://lh3.googleusercontent.com/d/1AWfiUF-gthh53q6W8mau_IvXuSpiXZGU",
    badge: "Bahari Fresh",
    emoji: "🐟",
    cat: "Choma Choma"
  }
];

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
  const [heroIndex, setHeroIndex] = useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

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
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/1T3S0PPp0_WSOlDof_LVb--9vG7lriLiO"
          alt="Coca-Cola"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Pepsi",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/1289f4hGtkpl25dBRuXm5Lp1wteI80vdJ"
          alt="Pepsi"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "WFP",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/1lrbgvkw17t-MhV5arqZMZmSuX_FLm1HH"
          alt="World Food Programme"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Bakhresa Group",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/13U1pWoEPjOMirmYsThmwcQVqofR5yFwS"
          alt="Bakhresa Group"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Judiciary - Mahakama Kuu",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/177xy_kw9TJJNDrwnzhnCuZxAJUlzwG0j"
          alt="Mahakama Kuu"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Meat King",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/1YNeLgt1_x7qWUcu3wNL5jqq6_Opbx-bo"
          alt="Meat King"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Booster Juice",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/1VHc0I1HsBMzhesG_RiLR1me48JMltVeE"
          alt="Booster Juice"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "BP",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/11ccIvv61rM3k4V6qF17VchFedCKfiaKC"
          alt="BP"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "Oryx Energies",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/1gaEWMTT8iVWGaaTxdKxxUdOVF0SnQ4Jn"
          alt="Oryx Energies"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3 transition-transform hover:scale-105 duration-300"
          referrerPolicy="no-referrer"
        />
      )
    },
    {
      name: "StarTimes",
      logo: (
        <img
          src="https://lh3.googleusercontent.com/d/17_DLwHX_HEAKTnwakPVcw6_niChR58xQ"
          alt="StarTimes"
          className="h-11 md:h-12 w-auto object-contain bg-white px-4 py-1.5 rounded-md shadow-sm border border-obs3 transition-transform hover:scale-105 duration-300"
          referrerPolicy="no-referrer"
        />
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
              <span className="text-[#dc2626]/[0.035] italic ml-4 font-serif font-normal">Good</span>
            </div>
            
            {/* Foreground Brand Header */}
            <h1 className="font-serif text-[42px] md:text-[84px] font-light leading-[1.02] text-[#111827] relative z-10 tracking-tight">
              The Good
              <br />
              <span className="italic text-[#dc2626] font-normal">Choice</span> for
              <br />
              Tanzanian Food
            </h1>
          </div>

          <p className="font-sans text-[13px] md:text-[15px] text-[#111827]/60 font-light leading-relaxed max-w-[460px] mb-8">
            From hearty <b>Pilau Pambe</b> to grand <b>Kisinia</b> platters — real Tanzanian home cooking, made fresh daily and ready for events of any size.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 items-center mb-8 w-full sm:w-auto">
            <StatefulButton
              onClick={triggerOrder}
              loadingText="Inafungua..."
              successText="Tayari!"
              className="inline-flex items-center justify-center gap-2.5 h-[54px] px-[26px] bg-[#C1272D] hover:bg-[#a61c21] text-white rounded-[12px] font-sans text-[15px] font-bold shadow-[0_10px_24px_-8px_rgba(193,39,45,0.55)] transition-all w-full sm:w-auto select-none cursor-pointer border-none"
            >
              <IconWA size={19} />
              Order on WhatsApp
            </StatefulButton>
            <Btn
              variant="outline"
              className="inline-flex items-center justify-center gap-2 h-[54px] px-[24px] bg-transparent text-[#211509] rounded-[12px] font-sans text-[15px] font-bold border-[1.5px] border-[#211509] hover:bg-[#211509] hover:text-[#FBF3E7] transition-all w-full sm:w-auto cursor-pointer"
              onClick={() => navigate("/menu")}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="shrink-0">
                <path d="M4 6h16M4 12h16M4 18h10" />
              </svg>
              View Menu
            </Btn>
          </div>
          
          {/* Video Welcome Card */}
          <div
            onClick={openVideo}
            className="flex items-center gap-[14px] p-3 bg-white border border-[#211509]/12 rounded-[16px] max-w-[420px] cursor-pointer hover:shadow-[0_12px_28px_-14px_rgba(33,21,9,0.25)] hover:-translate-y-0.5 transition-all duration-200 select-none mb-8 group"
          >
            <div className="w-14 h-14 rounded-[12px] bg-gradient-to-br from-[#2f4b37] to-[#23392a] shrink-0 relative flex items-center justify-center">
              <div className="w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center shadow-sm">
                <svg viewBox="0 0 24 24" fill="#211509" width="11" height="11" className="ml-0.5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <div className="leading-tight">
              <span className="block text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#2f4b37] font-mono">
                30 sec · Karibu
              </span>
              <div className="text-[14.5px] font-bold text-[#211509] mt-0.5 group-hover:text-[#dc2626] transition-colors">
                Meet the owner — a welcome from our kitchen
              </div>
              <div className="text-[12.5px] text-[#4a3a2c]/80 mt-0.5">
                Watch why Mbeya calls us the good choice
              </div>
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

        {/* Animated Hero Slideshow */}
        <div className="w-full md:w-[45%] z-10 px-4 md:px-0 mt-8 md:mt-0 flex items-center justify-center">
          <div className="relative w-full max-w-[480px] h-[390px] md:h-[490px] rounded-[24px] overflow-hidden border border-obs3 bg-obs2 shadow-2xl flex flex-col justify-end">
            {/* Background Image Carousel */}
            <div className="absolute inset-0">
              <AnimatePresence mode="wait">
                <motion.img
                  key={heroIndex}
                  src={HERO_SLIDES[heroIndex].image}
                  alt={HERO_SLIDES[heroIndex].name}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Badges */}
            <div className="absolute top-4 left-4 z-20 flex gap-2">
              <span className="bg-[#dc2626] text-white text-[9px] uppercase tracking-widest font-extrabold px-3 py-1 rounded-full border border-red-500/20 shadow-md">
                {HERO_SLIDES[heroIndex].badge}
              </span>
            </div>

            {/* Glassmorphic Active Item Card */}
            <div className="relative z-20 m-4 bg-white/95 backdrop-blur-md border border-gray-200/60 p-4 rounded-[18px] shadow-xl">
              <div className="flex justify-between items-start gap-2 mb-1">
                <div>
                  <span className="text-[10px] font-bold text-ochre uppercase tracking-wider">
                    {HERO_SLIDES[heroIndex].cat}
                  </span>
                  <h3 className="font-serif text-base md:text-lg font-extrabold text-gray-900 leading-tight mt-0.5 flex items-center gap-1.5">
                    <span>{HERO_SLIDES[heroIndex].emoji}</span> {HERO_SLIDES[heroIndex].name}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[9px] text-gray-500 block uppercase tracking-wider">Bei kuanzia</span>
                  <span className="font-serif font-extrabold text-ochre text-sm md:text-base">
                    TZS {HERO_SLIDES[heroIndex].price.toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="font-sans text-[11.5px] text-gray-600 leading-relaxed line-clamp-2 mb-3">
                {HERO_SLIDES[heroIndex].desc}
              </p>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                {/* Thumbnails indicator */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setHeroIndex(idx);
                      }}
                      className={`w-7 h-7 rounded-full overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        idx === heroIndex ? "border-ochre scale-110 shadow" : "border-transparent opacity-40 hover:opacity-100"
                      }`}
                    >
                      <img src={slide.image} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const targetItem = ALL_MENU.find((item) => item.id === HERO_SLIDES[heroIndex].id);
                    if (targetItem) setDrawer(targetItem);
                  }}
                  className="px-4 py-2 bg-[#dc2626] hover:bg-red-700 active:scale-95 text-white font-sans text-[10px] font-extrabold uppercase tracking-widest rounded-btn transition-all shrink-0 cursor-pointer shadow-md"
                >
                  Agiza Sasa
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES STRIP */}
      {/* Mobile view with motion marquee (left to right) */}
      <div className="w-full bg-obs4 border-y border-obs3 overflow-hidden py-5 md:hidden">
        <motion.div
          className="flex w-max divide-x divide-obs3"
          animate={{ x: ["-50%", "0%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 10,
          }}
        >
          {[
            { t: "Dine-In", s: "Comfortable seating daily", ic: <IconDineIn size={28} cl="text-ochre shrink-0" /> },
            { t: "Fast Delivery", s: "Order on WhatsApp", ic: <IconScooter size={28} cl="text-ochre shrink-0" /> },
            { t: "Event Catering", s: "All event sizes", ic: <IconCatering size={28} cl="text-ochre shrink-0" /> },
            { t: "Open Every Day", s: "7AM – 10PM always", ic: <IconClock size={28} cl="text-ochre shrink-0" /> },
            // Duplicated set for seamless infinite scroll
            { t: "Dine-In", s: "Comfortable seating daily", ic: <IconDineIn size={28} cl="text-ochre shrink-0" /> },
            { t: "Fast Delivery", s: "Order on WhatsApp", ic: <IconScooter size={28} cl="text-ochre shrink-0" /> },
            { t: "Event Catering", s: "All event sizes", ic: <IconCatering size={28} cl="text-ochre shrink-0" /> },
            { t: "Open Every Day", s: "7AM – 10PM always", ic: <IconClock size={28} cl="text-ochre shrink-0" /> }
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3.5 px-6 shrink-0">
              {a.ic}
              <div>
                <div className="font-sans font-bold text-[11px] text-ochre2 uppercase tracking-wide">{a.t}</div>
                <div className="font-sans text-[10px] text-cream/35 uppercase tracking-widest">{a.s}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Desktop view (static and centered) */}
      <div className="w-full bg-obs4 border-y border-obs3 py-5 hidden md:block">
        <div className="flex w-full justify-center divide-x divide-obs3">
          {[
            { t: "Dine-In", s: "Comfortable seating daily", ic: <IconDineIn size={28} cl="text-ochre shrink-0" /> },
            { t: "Fast Delivery", s: "Order on WhatsApp", ic: <IconScooter size={28} cl="text-ochre shrink-0" /> },
            { t: "Event Catering", s: "All event sizes", ic: <IconCatering size={28} cl="text-ochre shrink-0" /> },
            { t: "Open Every Day", s: "7AM – 10PM always", ic: <IconClock size={28} cl="text-ochre shrink-0" /> }
          ].map((a, i) => (
            <div key={i} className="flex items-center gap-3.5 px-14 shrink-0">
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
      <div className="bg-obs4 border-b border-obs3 py-[18px] w-full">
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
                  className="snap-center shrink-0 w-[285px] sm:w-[315px] lg:w-auto bg-gray-900 rounded-[24px] border border-gray-800 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_45px_rgba(193,39,45,0.12)] hover:border-[#C1272D]/40 transition-all duration-350 relative flex flex-col justify-between h-[380px] group overflow-hidden select-none cursor-pointer"
                >
                  {/* Full Background Image or Video with readable overlay */}
                  {item.videoUrl ? (
                    <div className="absolute inset-0 z-0">
                      <SafeVideo
                        src={item.videoUrl}
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        onTimeUpdate={(e) => {
                          if (e.currentTarget.currentTime >= 3) {
                            e.currentTarget.currentTime = 0;
                          }
                        }}
                      />
                      {/* Dark overlay with dynamic gradient for absolute readability of text */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/40" />
                    </div>
                  ) : item.image ? (
                    <div className="absolute inset-0 z-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {/* Dark overlay with dynamic gradient for absolute readability of text */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/40" />
                    </div>
                  ) : (
                    <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
                      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80" />
                    </div>
                  )}

                  {/* Foreground Content */}
                  <div className="relative z-10 flex flex-col justify-between h-full w-full">
                    {/* Top Badges / Row */}
                    <div className="flex justify-between items-center w-full mb-4">
                      <span className="bg-[#C1272D] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full select-none shadow-sm">
                        {badgeText}
                      </span>
                      <span className="text-[10px] font-bold text-white/90 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full font-sans flex items-center gap-1 shadow-sm">
                        🕒 {item.time}m
                      </span>
                    </div>

                    {/* Mid Text Info */}
                    <div className="flex-1 flex flex-col justify-end items-start mb-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-amber-400 mb-1 block font-sans drop-shadow-xs">
                        {item.cat}
                      </span>
                      <h3 className="font-serif text-[19px] font-black text-white group-hover:text-amber-300 transition-colors leading-tight line-clamp-1 drop-shadow-md">
                        {item.name}
                      </h3>
                      <p className="text-[12.5px] text-gray-200/95 leading-relaxed font-sans line-clamp-2 mt-1.5 pr-2 drop-shadow-sm font-light">
                        {item.desc}
                      </p>
                    </div>

                    {/* Bottom Price & Add to Cart Column */}
                    <div className="flex items-center justify-between pt-3.5 mt-3 border-t border-white/15">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-bold text-white/50 uppercase tracking-widest">BEI YETU</span>
                        <span className="font-mono text-[15.5px] font-black text-amber-400 tabular-nums tracking-tight">
                          TZS {item.price.toLocaleString()}
                        </span>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart(item);
                        }}
                        className={`w-9.5 h-9.5 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
                          qtyInCart > 0
                            ? "bg-[#10b981] text-white shadow-[#10b981]/25 scale-105"
                            : "bg-[#C1272D] text-white shadow-[#C1272D]/20 hover:bg-[#b91c1c] hover:scale-105 active:scale-95"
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
          <div className="text-center mb-16">
            <span className="font-sans text-teal text-[11.5px] font-bold tracking-[0.08em] uppercase bg-teal/8 px-3.5 py-1.5 rounded-full inline-block mb-3">
              Simple & Fast
            </span>
            <h2 className="font-serif text-[32px] md:text-[46px] font-semibold text-cream tracking-tight">
              How to <span className="italic text-ochre font-normal">Order</span>
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-7 mb-14">
            {/* Dashed connector line for desktop */}
            <div className="hidden md:block absolute top-[52px] left-[12.5%] right-[12.5%] h-0 border-t-[1.5px] border-dashed border-[#E7CBA6] z-0 pointer-events-none" />

            {[
              {
                n: "01",
                t: "Piga Simu / WhatsApp",
                d: "Send us a message on WhatsApp or call 0714 747 693 to place your order.",
                icon: (
                  <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.5 3.5A11 11 0 0 0 3.7 17.4L2 22l4.7-1.6A11 11 0 1 0 20.5 3.5z" />
                  </svg>
                )
              },
              {
                n: "02",
                t: "Chagua Chakula",
                d: "Tell us what you'd like from the menu — we'll confirm availability and price.",
                icon: (
                  <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16M4 6l2 12a2 2 0 0 0 2 1.6h8a2 2 0 0 0 2-1.6L20 6M9 10v6M15 10v6" />
                  </svg>
                )
              },
              {
                n: "03",
                t: "Lipa na Lipa",
                d: "Pay on delivery (cash), M-Pesa, or confirm your dine-in reservation.",
                icon: (
                  <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="6" width="18" height="13" rx="2" />
                    <path d="M3 10h18M7 15h4" />
                  </svg>
                )
              },
              {
                n: "04",
                t: "Pokea au Kuja",
                d: "We deliver to Mbeya City or you can dine in. Catering requires 24hr notice.",
                icon: (
                  <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 12l1.5-5A2 2 0 0 1 6.4 5.5h11.2A2 2 0 0 1 19.5 7L21 12" />
                    <rect x="3" y="12" width="18" height="6" rx="1.5" />
                    <circle cx="7.5" cy="18.5" r="1.5" />
                    <circle cx="16.5" cy="18.5" r="1.5" />
                  </svg>
                )
              }
            ].map((s, i) => (
              <div key={i} className="relative z-10 bg-white border border-obs3 rounded-[20px] p-[30px_24px_28px] shadow-[0_16px_32px_-20px_rgba(33,21,9,0.18)] flex flex-col h-full text-left">
                <div className="flex items-center gap-3.5 mb-[22px]">
                  <div className="w-11 h-11 rounded-full bg-obs border-[1.5px] border-dashed border-teal flex items-center justify-center shrink-0">
                    <span className="font-serif font-semibold italic text-teal text-base">{s.n}</span>
                  </div>
                  <div className="flex items-center justify-center text-ochre shrink-0">
                    {s.icon}
                  </div>
                </div>
                <h3 className="font-serif text-[19px] font-semibold text-cream mb-2 leading-tight">{s.t}</h3>
                <p className="font-sans text-[13.5px] text-cream2 leading-relaxed font-light">{s.d}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <StatefulButton
              onClick={triggerOrder}
              loadingText="Inajiandaa..."
              successText="Tayari!"
              className="inline-flex items-center justify-center gap-2.5 bg-teal2 text-white border-none py-[18px] px-[34px] rounded-[14px] font-sans font-bold text-[15.5px] cursor-pointer shadow-[0_14px_28px_-10px_rgba(35,57,42,0.5)] transition-all hover:bg-teal w-full sm:w-auto"
            >
              <IconWA size={20} /> Order Now on WhatsApp
            </StatefulButton>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="bg-gradient-to-br from-[#E7CBA6] to-[#F3E6D3] py-16 border-y border-obs3 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-[19px] h-[19px]">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                ),
                lbl: "Happy Customers",
                val: "2,500+",
                sub: "Instagram community"
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-[19px] h-[19px]">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                ),
                lbl: "Food Posts",
                val: "850+",
                sub: "Active since day one"
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-[19px] h-[19px]">
                    <path d="M12 2l2.9 6.9L22 9.2l-5.5 4.8 1.7 7-6.2-3.9-6.2 3.9 1.7-7L2 9.2l7.1-.3z" />
                  </svg>
                ),
                lbl: "Google Rating",
                val: "4.8",
                sub: "From 300+ reviews"
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="#C1272D" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-[19px] h-[19px]">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                ),
                lbl: "Open Daily",
                val: "7 days",
                sub: "Mon to Sun, always"
              }
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-[18px] p-7 shadow-[0_16px_30px_-18px_rgba(33,21,9,0.2)] flex flex-col text-left">
                <div className="w-[38px] h-[38px] rounded-[10px] bg-[#C1272D]/10 flex items-center justify-center mb-4.5">
                  {s.icon}
                </div>
                <div className="font-mono text-[10.5px] font-bold tracking-[0.07em] uppercase text-ochre2 mb-2">
                  {s.lbl}
                </div>
                <div className="font-serif font-semibold text-[36px] tracking-tight text-cream mb-1 leading-none">
                  {s.val}
                </div>
                <div className="text-[12.5px] text-cream2 font-light">
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-12 md:py-20 px-4 md:px-12 border-t border-obs3 overflow-hidden" id="good-choice-reviews-area">
        <Testimonials />
      </section>

      {/* CATERING PROMO */}
      <section className="bg-obs4 border-t border-obs3 py-16 px-4 md:px-12">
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
              { ic: "🎉", t: "Weddings", d: "Up to 1,000 guests", cat: "weddings" },
              { ic: "🏢", t: "Corporate", d: "Business events", cat: "corporate" },
              { ic: "🕌", t: "Ramadan Iftari", d: "Community events", cat: "ramadan" },
              { ic: "👨‍👩‍👧‍👦", t: "Family Events", d: "Any size gathering", cat: "family" }
            ].map((s, i) => (
              <div
                key={i}
                onClick={() => navigate(`/gallery?category=${s.cat}`)}
                className="bg-obs border border-obs3 rounded-[14px] p-4 flex flex-col items-center text-center hover:border-ochre/60 hover:bg-obs2/60 cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl active:scale-95 group select-none"
                title={`Tazama picha na video za ${s.t}`}
              >
                <div className="mb-2 group-hover:scale-110 transition-transform duration-300">
                  <CustomIcon symbol={s.ic} size={32} cl="text-ochre group-hover:text-ochre2" />
                </div>
                <div className="font-sans text-[12px] font-bold text-cream group-hover:text-ochre transition-colors">{s.t}</div>
                <div className="font-sans text-[10px] text-cream/40 mt-0.5 group-hover:text-cream/50 transition-colors">{s.d}</div>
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
