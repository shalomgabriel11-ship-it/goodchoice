import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ALL_MENU, CATS, FILTERS } from "../data";
import { MenuItem } from "../types";
import { MenuCard } from "../components/MenuCard";
import { DishDrawer } from "../components/DishDrawer";
import { CustomIcon, IconClock, IconWA, IconCheck, IconPlus, IconMinus, IconX } from "../components/Icons";

export const MenuPage: React.FC = () => {
  const { cart, updateQty, cartCount, cartTotal, triggerOrder } = useCart();
  const navigate = useNavigate();
  const [activeCat, setActiveCat] = useState("All");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<MenuItem | null>(null);
  const [search, setSearch] = useState("");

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
      search === "" || item.name.toLowerCase().includes(search.toLowerCase());
    return catOk && filterOk && searchOk;
  });

  return (
    <div className="pt-[64px] min-h-screen bg-obs pb-[120px] md:pb-0 animate-[fadeIn_0.4s_ease-out]">
      {/* Header banner */}
      <div className="bg-obs2 border-b border-obs3 py-10 md:py-14 px-4 md:px-12 text-center">
        <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
          Good Choice Restaurant
        </span>
        <h1 className="font-serif text-[36px] md:text-[56px] text-cream font-light">
          Our Full <span className="italic text-ochre">Menu</span>
        </h1>
        <p className="font-sans text-[13px] text-cream/50 mt-2">
          All dishes prepared fresh daily · Halal Certified · Open 7AM–10PM
        </p>
      </div>

      <div className="flex flex-col md:flex-row h-auto md:h-[calc(100vh-64px)] md:overflow-hidden">
        {/* Left Sidebar on Desktop */}
        <aside className="hidden md:flex flex-col w-[240px] shrink-0 bg-obs2 border-r border-obs3 h-full overflow-y-auto sticky top-[64px] p-8">
          <h2 className="font-serif text-[22px] font-light text-cream mb-6">Categories</h2>
          <ul className="space-y-1 mb-8">
            {CATS.map((c) => (
              <li
                key={c}
                onClick={() => setActiveCat(c)}
                className={`cursor-pointer font-sans text-[11px] tracking-wider uppercase font-bold py-2.5 px-4 rounded-chip transition-all ${
                  activeCat === c
                    ? "bg-ochre text-obs shadow-[0_4px_12px_rgba(220,38,38,0.15)]"
                    : "text-cream/50 hover:text-cream hover:bg-obs3"
                }`}
              >
                {c}
              </li>
            ))}
          </ul>
          <div>
            <div className="text-[9px] font-bold uppercase tracking-[0.2em] text-terra mb-3">Dietary</div>
            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => toggleFilter(f)}
                  className={`px-3 py-1.5 rounded-pill text-[9px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    activeFilters.includes(f)
                      ? "bg-ochre border-ochre text-obs"
                      : "border-obs3 text-cream/50 hover:border-cream/50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          {cartCount > 0 && (
            <div className="mt-auto pt-6 border-t border-obs3">
              <div className="font-sans text-[11px] text-cream/40 mb-3">
                {cartCount} items · TZS {cartTotal.toLocaleString()}
              </div>
              <button
                onClick={triggerOrder}
                className="flex items-center justify-center gap-2 w-full h-[42px] bg-[#25d366] text-white rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-[#22c35e] transition-colors cursor-pointer"
              >
                <IconWA size={14} />
                Order via WhatsApp
              </button>
            </div>
          )}
        </aside>

        {/* Main Product Layout Column */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-5 md:p-8 bg-obs">
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes..."
              className="flex-1 px-4 py-2.5 bg-obs2 border border-obs3 rounded-pill text-cream text-[13px] font-sans outline-none focus:border-ochre/50 placeholder:text-cream/30"
            />
            <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  onClick={() => toggleFilter(f)}
                  className={`shrink-0 px-4 py-2 rounded-pill text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                    activeFilters.includes(f)
                      ? "bg-ochre border-ochre text-obs"
                      : "border-obs3 text-cream/50 hover:border-cream/50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Category Horizontal Tabs */}
          <div className="md:hidden flex gap-2 overflow-x-auto no-scrollbar mb-5 -mx-4 px-4">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`shrink-0 px-4 py-2 rounded-full font-sans text-[11px] font-semibold uppercase tracking-wide transition-all cursor-pointer ${
                  activeCat === c ? "bg-ochre text-obs" : "bg-obs2 text-cream/50 border border-obs3"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-[26px] text-cream">
              {activeCat} <span className="italic text-ochre">{activeCat === "All" ? "Dishes" : "Menu"}</span>
            </h2>
            <span className="font-sans text-[11px] text-cream/40">{filtered.length} items</span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center py-20 text-center text-cream/45">
              <div className="mb-4">
                <CustomIcon symbol="🔍" size={48} cl="text-cream/20" />
              </div>
              <div className="font-serif text-xl">Inasikitisha, hakuna chakula kilichopatikana</div>
              <p className="font-sans text-[12px] text-cream/30 mt-1">Jaribu kuandika jina tofauti au kubadilisha vichujio</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {filtered.map((item) => (
                <MenuCard key={item.id} item={item} onClick={setDrawer} className="max-w-[290px] sm:max-w-none mx-auto w-full" />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Cart Action Bar */}
      {cartCount > 0 && (
        <div className="md:hidden fixed bottom-[60px] left-0 w-full bg-obs border-t border-obs3 p-4 z-30">
          <div className="flex justify-between items-center mb-3 text-cream">
            <div className="font-sans text-[12px] font-semibold">
              {cartCount} item{cartCount > 1 ? "s" : ""} in cart
            </div>
            <div className="font-serif text-[18px] text-ochre italic">TZS {cartTotal.toLocaleString()}</div>
          </div>
          <button
            onClick={triggerOrder}
            className="flex items-center justify-center gap-2 w-full h-[44px] bg-[#25d366] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider cursor-pointer"
          >
            <IconWA size={16} /> Order on WhatsApp
          </button>
        </div>
      )}

      {drawer && <DishDrawer item={drawer} onClose={() => setDrawer(null)} />}
    </div>
  );
};
export default MenuPage;
