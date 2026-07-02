import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { ALL_MENU, CATS, FILTERS } from "../data";
import { MenuItem } from "../types";
import { DishDrawer } from "../components/DishDrawer";
import { CustomIcon, IconClock, IconWA, IconCheck, IconPlus, IconMinus, IconX } from "../components/Icons";

// Pure SVG Kanga Border Pattern
const KangaBorder: React.FC<{ flip?: boolean; className?: string }> = ({ flip = false, className = "" }) => (
  <div 
    className={`w-full h-3 bg-repeat-x opacity-90 ${className}`} 
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='12' viewBox='0 0 24 12'%3E%3Cpath d='M0 ${flip ? 0 : 12} L12 ${flip ? 12 : 0} L24 ${flip ? 0 : 12} Z' fill='%23C1272D'/%3E%3Ccircle cx='12' cy='${flip ? 4 : 8}' r='1.8' fill='%23FFFFFF'/%3E%3C/svg%3E")`,
      backgroundSize: '24px 12px'
    }} 
  />
);

// Elegant menu flourish ornament
const MenuFlourish: React.FC = () => (
  <div className="flex justify-center items-center gap-3 my-12 text-[#C1272D]/20 select-none">
    <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C1272D]" />
    <span className="text-base font-serif italic text-[#C1272D]/40">❦ Good Choice ❦</span>
    <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C1272D]" />
  </div>
);

// Category titles map for Swahili-English warm headers
const CAT_INFO: Record<string, { sw: string; en: string; desc: string }> = {
  "Mchana & Usiku": {
    sw: "Mchana & Usiku",
    en: "Lunch & Dinner Favorites",
    desc: "Vyakula halisi vya asili kama Ugali, Wali mshale, na Sato wa mchuzi, vikipikwa safi kila siku."
  },
  "Biriani Special": {
    sw: "Biriani Maalum",
    en: "Aromatic Biryani Specials",
    desc: "Wali laini wa biriani uliopikwa na mchanganyiko wa siri wa viungo vya kienyeji na nyama laini."
  },
  "Mchemsho & Makange": {
    sw: "Mchemsho & Makange",
    en: "Local Stews & Sizzling Sensation",
    desc: "Supu safi iliyochemshwa vizuri na makange yenye vitunguu vingi, ndizi, na pilipili hoho."
  },
  "Choma Choma": {
    sw: "Choma Choma",
    en: "Flame-Grilled Delicacies",
    desc: "Mishikaki na kuku choma wa mkaa, vilivyochomwa kwa moto sahihi vikiwa na harufu murua ya moshi."
  },
  "Chips & Snacks": {
    sw: "Chips & Vitafunwa Vya Viazi",
    en: "Fresh Fries & Loaded Platters",
    desc: "Chips kavu za viazi mbatata safi, zege/chips yai, na chips vuruga za kuku na mbuzi."
  },
  "Vitafunwa": {
    sw: "Vitafunwa vya Asubuhi",
    en: "Breakfast & Handcrafted Snacks",
    desc: "Maandazi ya moto, chapati za kusukuma, na sambusa za pembe tatu zilizofungwa kwa mkono."
  },
  "Vinywaji": {
    sw: "Vinywaji Baridi & Moto",
    en: "Refreshing Drinks & Milk Tea",
    desc: "Chai asilia ya maziwa moto na maziwa fresh ya ng'ombe yaliyochemshwa."
  },
  "Ofa Maalum": {
    sw: "Ofa Maalum & Visinia",
    en: "Shared Platters & Special Combos",
    desc: "Visinia maalum na Family Combo kubwa kwa ajili ya mikusanyiko ya familia na sherehe."
  }
};

export const MenuPage: React.FC = () => {
  const { cart, addToCart, cartCount, cartTotal, triggerOrder } = useCart();
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("All");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<MenuItem | null>(null);
  const [search, setSearch] = useState("");

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const toggleFilter = (f: string) => {
    setActiveFilters((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    );
  };

  const filtered = ALL_MENU.filter((item) => {
    const catOk = activeCat === "All" || item.cat === activeCat;
    const filterOk =
      activeFilters.length === 0 || activeFilters.every((f) => item.tags.includes(f));
    const searchOk =
      search === "" ||
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.desc && item.desc.toLowerCase().includes(search.toLowerCase()));
    return catOk && filterOk && searchOk;
  });

  // Group items by category for the structured print menu feel
  const categoriesToRender = CATS.filter(c => c !== "All");

  const handleTabClick = (cat: string) => {
    setActiveCat(cat);
    if (cat === "All") {
      window.scrollTo({ top: 380, behavior: "smooth" });
    } else {
      // If we are showing only one, we don't need to scroll, but let's reset scroll position
      const mainCol = document.getElementById("menu-listings-container");
      if (mainCol) {
        mainCol.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="pt-[64px] min-h-screen bg-[#FDFBF7] text-gray-900 pb-[140px] md:pb-[40px] animate-[fadeIn_0.4s_ease-out]">
      {/* Red Header Pattern Background */}
      <div className="bg-[#C1272D] text-white py-12 md:py-16 px-4 md:px-12 text-center relative overflow-hidden">
        {/* Abstract geometric background elements */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="font-sans text-white/85 text-[11px] font-extrabold tracking-[0.25em] uppercase block mb-3">
            📍 Forest, Karibu na High Court, Mbeya
          </span>
          <h1 className="font-serif text-[38px] md:text-[58px] text-white font-extrabold leading-tight">
            Menu <span className="italic font-normal text-white/95">Kamili</span>
          </h1>
          <p className="font-sans text-sm md:text-base text-white/90 mt-3 max-w-xl mx-auto font-medium leading-relaxed">
            Chakula kizuri, safi na cha kitamaduni kilichopikwa kwa viungo asilia vya Mbeya. Bei zetu ni za kuridhisha kwa kila mteja.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs text-white/85 font-semibold">
            <span className="bg-black/15 px-3 py-1.5 rounded-full backdrop-blur-xs">🕒 7AM – 10PM Everyday</span>
            <span className="bg-black/15 px-3 py-1.5 rounded-full backdrop-blur-xs">🥩 Halal Certified</span>
            <span className="bg-black/15 px-3 py-1.5 rounded-full backdrop-blur-xs">📞 0714 747 693</span>
          </div>
        </div>
      </div>

      {/* Decorative Traditional Kanga Border Divider */}
      <KangaBorder />

      {/* Sticky Category Quick Tabs Bar */}
      <div className="sticky top-[64px] z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
            <button
              onClick={() => handleTabClick("All")}
              className={`shrink-0 px-5 py-2.5 rounded-full font-sans text-[11px] font-extrabold uppercase tracking-widest transition-all duration-150 cursor-pointer ${
                activeCat === "All"
                  ? "bg-[#C1272D] text-white shadow-md shadow-[#C1272D]/15 scale-102"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:text-gray-900"
              }`}
            >
              All Dishes
            </button>
            {categoriesToRender.map((c) => (
              <button
                key={c}
                onClick={() => handleTabClick(c)}
                className={`shrink-0 px-5 py-2.5 rounded-full font-sans text-[11px] font-extrabold uppercase tracking-widest transition-all duration-150 cursor-pointer ${
                  activeCat === c
                    ? "bg-[#C1272D] text-white shadow-md shadow-[#C1272D]/15 scale-102"
                    : "bg-white text-gray-700 border border-gray-200 hover:border-gray-400 hover:text-gray-900"
                }`}
              >
                {CAT_INFO[c]?.sw || c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-8" id="menu-listings-container">
        {/* Dynamic Filters & Search Input bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 bg-white p-4 md:p-6 rounded-2xl border border-gray-100 shadow-xs">
          <div className="flex-1 relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tafuta chakula (mf. Wali, Biriani, Sato, Kuku)..."
              className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[14px] font-sans outline-none focus:border-[#C1272D]/50 focus:bg-white focus:ring-1 focus:ring-[#C1272D]/20 transition-all placeholder:text-gray-400 text-gray-900"
            />
            <span className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none select-none">🔍</span>
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <IconX size={16} />
              </button>
            )}
          </div>
          
          <div className="flex gap-2 items-center overflow-x-auto no-scrollbar py-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 mr-1 hidden sm:inline select-none">
              Filter:
            </span>
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => toggleFilter(f)}
                className={`shrink-0 px-4 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-wider border transition-all duration-150 cursor-pointer ${
                  activeFilters.includes(f)
                    ? "bg-[#C1272D] border-transparent text-white shadow-xs"
                    : "bg-white border-gray-200 text-gray-600 hover:border-gray-400 hover:text-gray-900"
                }`}
              >
                {f} {activeFilters.includes(f) && "✓"}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Listings Container */}
        <div>
          {/* Main List Rendering */}
          {categoriesToRender.map((categoryName) => {
            // Filter items within this category based on search & tags
            const itemsInCat = filtered.filter(item => item.cat === categoryName);
            
            // If we are filtering and this category has no matches, do not render it
            if (itemsInCat.length === 0) return null;

            // If activeCat is not All and is not this category, do not render
            if (activeCat !== "All" && activeCat !== categoryName) return null;

            const info = CAT_INFO[categoryName] || { sw: categoryName, en: "", desc: "" };

            return (
              <section 
                key={categoryName} 
                className="mb-14 scroll-mt-24"
              >
                {/* Category Header Card */}
                <div className="border-b-2 border-[#C1272D] pb-3 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-2">
                  <div>
                    <h2 className="font-serif text-[28px] md:text-[34px] font-extrabold text-gray-900 flex items-center gap-3">
                      <span className="text-[#C1272D] select-none">✦</span>
                      {info.sw}
                    </h2>
                    {info.en && (
                      <p className="font-sans text-[11px] font-extrabold text-[#C1272D] uppercase tracking-widest mt-1">
                        {info.en}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-semibold text-gray-400 shrink-0 font-sans">
                    {itemsInCat.length} dishes available
                  </span>
                </div>

                {info.desc && (
                  <p className="text-xs md:text-sm text-gray-500 italic mb-8 max-w-2xl font-serif">
                    {info.desc}
                  </p>
                )}

                {/* Grid of printed items (2 columns on desktop/tablet, 1 on mobile) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-6">
                  {itemsInCat.map((item) => {
                    const cartItem = cart.find((c) => c.id === item.id);
                    const qtyInCart = cartItem ? cartItem.qty : 0;

                    return (
                      <div
                        key={item.id}
                        onClick={() => setDrawer(item)}
                        className="group flex flex-col justify-between p-4 -mx-4 rounded-xl hover:bg-[#C1272D]/[0.03] transition-all duration-150 cursor-pointer border border-transparent hover:border-gray-100"
                      >
                        <div>
                          {/* Item Name, Leader Line & Tabular Price */}
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-serif text-base md:text-[17px] font-extrabold text-gray-900 group-hover:text-[#C1272D] transition-colors flex items-center gap-2">
                              <span className="text-xl filter drop-shadow-xs shrink-0 select-none">
                                {item.emoji}
                              </span>
                              <span className="leading-tight">{item.name}</span>
                              {item.badge && (
                                <span className="text-[8px] font-sans font-extrabold uppercase tracking-wider bg-[#C1272D] text-white px-2 py-0.5 rounded-full select-none">
                                  {item.badge}
                                </span>
                              )}
                            </span>
                            
                            {/* Traditional Dot Leader Line */}
                            <span className="flex-1 border-b border-dotted border-gray-350 mx-2 self-end transform -translate-y-1 group-hover:border-gray-400 transition-colors"></span>
                            
                            {/* Right-aligned Price Column with custom Add Cart controller */}
                            <div className="flex items-center gap-3 shrink-0" onClick={(e) => e.stopPropagation()}>
                              <span className="font-mono text-[14px] md:text-[15.5px] font-extrabold text-[#C1272D] tabular-nums tracking-tight">
                                TZS {item.price.toLocaleString()}
                              </span>
                              
                              <button
                                onClick={() => addToCart(item)}
                                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 select-none cursor-pointer ${
                                  qtyInCart > 0
                                    ? "bg-teal text-white border-transparent hover:bg-teal2 scale-105"
                                    : "bg-[#C1272D] text-white border-transparent hover:bg-[#b91c1c] hover:scale-105 active:scale-95"
                                }`}
                                title="Ongeza kwenye toroli"
                              >
                                {qtyInCart > 0 ? (
                                  <span className="text-[12px] font-sans font-bold">{qtyInCart}</span>
                                ) : (
                                  <IconPlus size={12} />
                                )}
                              </button>
                            </div>
                          </div>

                          {/* Item Swahili Description */}
                          {item.desc && (
                            <p className="text-[12px] text-gray-500 leading-relaxed mt-1.5 pl-8 pr-14">
                              {item.desc}
                            </p>
                          )}
                        </div>

                        {/* Extra item metadata (Prep time, Dietary Tags) */}
                        <div className="flex items-center gap-2 mt-2 pl-8 flex-wrap">
                          <span className="text-[9.5px] font-bold text-gray-400 flex items-center gap-1 font-sans select-none">
                            <IconClock size={11} cl="text-gray-400" /> {item.time}m
                          </span>
                          {item.tags.map((t) => (
                            <span
                              key={t}
                              className="text-[9px] font-extrabold text-[#C1272D]/85 uppercase tracking-wider font-sans bg-[#C1272D]/5 px-2 py-0.5 rounded-sm select-none"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Visual End Ornament to mimic menu layout */}
                <MenuFlourish />
              </section>
            );
          })}

          {/* Empty Search / Filter state */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center py-24 text-center text-gray-500">
              <span className="text-5xl mb-4 select-none filter drop-shadow-sm">🔍</span>
              <div className="font-serif text-2xl font-bold text-gray-900">Hakuna kilichopatikana</div>
              <p className="font-sans text-xs text-gray-400 mt-2 max-w-sm">
                Inasikitisha, hakuna sahani iliyolingana na neno au vichujio vyako. Jaribu kuandika neno jingine.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setActiveFilters([]);
                  setActiveCat("All");
                }}
                className="mt-6 px-5 py-2.5 bg-[#C1272D] text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#b91c1c] transition-all cursor-pointer shadow-xs"
              >
                Ondoa Vichujio Vyote
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Traditional Kanga border footer divider */}
      <KangaBorder flip className="mt-16" />

      {/* Float Mobile Action Cart Bar */}
      {cartCount > 0 && (
        <div className="md:hidden fixed bottom-[60px] left-0 w-full bg-white/95 backdrop-blur-md border-t border-gray-200/80 p-4 z-40 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] animate-[fadeUp_0.3s_ease-out]">
          <div className="flex justify-between items-center mb-3">
            <div className="font-sans text-xs font-extrabold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse"></span>
              {cartCount} item{cartCount > 1 ? "s" : ""} in cart
            </div>
            <div className="font-serif text-lg font-extrabold text-[#C1272D] tabular-nums">
              TZS {cartTotal.toLocaleString()}
            </div>
          </div>
          <StatefulButton
            onClick={triggerOrder}
            loadingText="Inajiandaa..."
            successText="Tayari!"
            className="flex items-center justify-center gap-2 w-full h-[46px] bg-[#25d366] hover:bg-[#22c35e] text-white rounded-xl font-sans text-[11px] font-extrabold uppercase tracking-widest select-none shrink-0 shadow-lg shadow-[#25d366]/20 transition-all duration-200"
          >
            <IconWA size={16} /> Order on WhatsApp
          </StatefulButton>
        </div>
      )}

      {/* Detail Dish drawer popup */}
      {drawer && <DishDrawer item={drawer} onClose={() => setDrawer(null)} />}
    </div>
  );
};

export default MenuPage;
