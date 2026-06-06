import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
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

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { triggerOrder } = useCart();
  const [drawer, setDrawer] = useState<MenuItem | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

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
          <div className="flex items-center gap-2 mb-5">
            <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="font-sans text-[11px] text-teal tracking-widest uppercase">
              Open Now · 7:00 AM – 10:00 PM Daily
            </span>
          </div>
          <div className="flex items-center gap-2 font-sans text-[11px] text-ochre tracking-[0.25em] uppercase font-bold mb-4">
            Mbeya City, Tanzania <Stars n={3} />
          </div>
          <h1 className="font-serif text-[38px] md:text-[72px] font-light leading-[1.05] text-cream mb-4 max-w-[540px]">
            The <span className="italic text-ochre2">Best Choice</span> for Tanzanian Cuisine
          </h1>
          <p className="font-sans text-[13px] md:text-[15px] text-cream/55 font-light leading-relaxed max-w-[460px] mb-8">
            From hearty Pilau Pambe to grand Kisinia platters — authentic traditional Tanzanian cooking with catering for
            events of all sizes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 items-center mb-8">
            <button
              onClick={triggerOrder}
              className="inline-flex items-center justify-center gap-2 h-[50px] px-6 bg-[#25d366] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider hover:bg-[#22c35e] transition-colors w-full sm:w-auto"
            >
              <IconWA size={18} />
              Order on WhatsApp
            </button>
            <Btn variant="outline" className="h-[50px] text-[12px] w-full sm:w-auto" onClick={() => navigate("/menu")}>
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
              <span className="text-cream/50 flex items-center gap-1">
                4.8 · Chakula ni kitamu sanaaaaa{" "}
                <CustomIcon symbol="🔥" size={13} cl="text-terra inline-block align-middle" />
              </span>
            </div>
            <span className="text-obs3 hidden md:inline">|</span>
            <span className="text-teal flex items-center gap-1.5">
              <IconShield size={13} /> Halal Certified
            </span>
          </div>
        </div>

        {/* Desktop hero visual */}
        <div className="hidden md:flex w-[45%] h-full absolute right-0 top-0 items-center justify-center">
          <div className="relative w-[500px] h-[500px]">
            <div className="w-full h-full rounded-full plate-gradient flex items-center justify-center shadow-[0_0_100px_rgba(99,102,241,0.08)] border border-ochre/10">
              <CustomIcon symbol="🫕" size={160} cl="text-ochre2" />
            </div>
            {[
              { em: "🍚", pos: "top-8 right-20" },
              { em: "🥩", pos: "bottom-12 right-8" },
              { em: "🥤", pos: "bottom-8 left-16" }
            ].map((b, i) => (
              <div
                key={i}
                className={`absolute ${b.pos} w-[60px] h-[60px] rounded-full food-gradient flex items-center justify-center border border-obs3 shadow-lg`}
              >
                <CustomIcon symbol={b.em} size={28} cl="text-ochre2" />
              </div>
            ))}
            {/* Logo badge */}
            <div className="absolute top-6 left-10 bg-obs2 border border-ochre/30 rounded-[14px] px-4 py-3 text-center shadow-lg">
              <div className="flex justify-center mb-1.5">
                <Stars n={3} />
              </div>
              <div className="font-serif text-[14px] text-cream font-light">Good Choice</div>
              <div className="font-sans text-[8px] text-terra uppercase tracking-widest">Restaurant</div>
            </div>
          </div>
        </div>

        {/* Mobile visual */}
        <div className="md:hidden w-[120px] h-[120px] rounded-full plate-gradient flex items-center justify-center mx-auto mt-2 mb-8 border border-ochre/15 shadow-[0_0_40px_rgba(99,102,241,0.12)]">
          <CustomIcon symbol="🫕" size={56} cl="text-ochre2" />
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

      {/* POPULAR DISHES */}
      <section className="bg-cream2 py-16 md:py-20 px-4 md:px-12 text-obs animate-[fadeIn_0.5s_ease-out]">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
                Maarufu Zaidi
              </span>
              <h2 className="font-serif text-[34px] md:text-[48px] text-obs-heavy">
                Favourite <span className="italic text-ochre">Dishes</span>
              </h2>
            </div>
            <Link
              to="/menu"
              className="font-sans text-[11px] font-bold text-terra uppercase tracking-widest border-b border-terra/30 pb-1 whitespace-nowrap align-self-start md:align-self-auto"
            >
              View Full Menu →
            </Link>
          </div>
          <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-visible no-scrollbar pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
            {ALL_MENU.slice(0, 4).map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                onClick={setDrawer}
                className="w-[280px] sm:w-[320px] md:w-auto shrink-0"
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
            <button
              onClick={triggerOrder}
              className="inline-flex items-center gap-2 h-[52px] px-8 bg-[#25d366] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider hover:bg-[#22c35e] transition-colors shadow-lg cursor-pointer"
            >
              <IconWA size={18} /> Order Now on WhatsApp
            </button>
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
      <section className="bg-obs py-16 md:py-24 px-4 md:px-12 border-t border-obs3">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-12 text-center md:text-left">
            <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
              Maoni ya Wateja
            </span>
            <h2 className="font-serif text-[32px] md:text-[44px] text-cream">
              What Our <span className="italic text-ochre">Customers Say</span>
            </h2>
          </div>
          <div className="border border-ochre/40 rounded-[18px] p-8 md:p-12 bg-obs2 mb-5 relative overflow-hidden">
            <IconStar size={60} cl="text-ochre/8 absolute -top-2 right-4" />
            <Stars />
            <p className="font-serif italic text-[20px] md:text-[26px] text-cream leading-relaxed my-6 md:max-w-[82%]">
              "Chakula ni kitamu sanaaaaa!{" "}
              <CustomIcon symbol="🔥" size={24} cl="text-terra inline-block align-middle" /> Good Choice ndio mahali
              pekee Mbeya ambako Pilau Pambe ni halisi — ladha ya mama wa nyumbani. Sijawahi kukata tamaa na hii
              restaurant."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-ochre flex items-center justify-center text-obs font-bold font-sans">
                AM
              </div>
              <div>
                <div className="font-sans text-[13px] font-bold text-cream">Amina M.</div>
                <div className="font-sans text-[10px] text-ochre uppercase tracking-widest">
                  Instagram · @goodchoicerestaurant4
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                q: "Kisinia yao ni kubwa na ya kutosha kwa familia nzima. Familia yetu ya watu 6 tulishiba vizuri na bei ni nzuri sana. Tutarudi tena!",
                n: "John T.",
                r: "Google Review · Mbeya",
                init: "JT"
              },
              {
                q: "Walitupikia catering event yetu ya watu 200 bila tatizo lolote. Chakula kilifika mapema, kilikuwa kitamu, na utaratibu ulikuwa mzuri sana. Asanteni sana!",
                n: "Fatuma K.",
                r: "Verified Customer",
                init: "FK"
              }
            ].map((rv, i) => (
              <div key={i} className="bg-obs2 border border-obs3 rounded-[16px] p-6 md:p-7">
                <Stars />
                <p className="font-sans text-[13px] text-cream/65 leading-relaxed my-4 italic">"{rv.q}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-obs3 text-cream flex items-center justify-center text-[10px] font-bold">
                    {rv.init}
                  </div>
                  <div>
                    <div className="font-sans text-[12px] font-bold text-cream">{rv.n}</div>
                    <div className="font-sans text-[10px] text-cream/35">{rv.r}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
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
        <FloatingVideoPlayer src="https://assets.mixkit.co/videos/preview/mixkit-cooking-in-a-modern-kitchen-40156-large.mp4" onClose={() => setVideoOpen(false)} />
      )}
    </div>
  );
};
export default Home;
