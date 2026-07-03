import React, { useState } from "react";
import { MenuItem } from "../types";
import { useCart } from "../context/CartContext";
import { CustomIcon, IconPlus, IconCheck, IconClock } from "./Icons";
import { GlowCard } from "@/components/ui/spotlight-card";

interface MenuCardProps {
  item: MenuItem;
  onClick: (item: MenuItem) => void;
  className?: string;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, onClick, className = "" }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <GlowCard
      glowColor="orange"
      customSize={true}
      onClick={() => onClick(item)}
      className={`relative aspect-square cursor-pointer group overflow-hidden bg-obs2 border border-obs3 rounded-[18px] transition-all duration-300 hover:shadow-2xl hover:border-ochre/30 flex flex-col justify-between p-0 ${className}`}
    >
      {/* Upper Emoji/Image Section */}
      <div className="h-[48%] w-full bg-obs3/40 relative flex items-center justify-center overflow-hidden border-b border-obs3/50 rounded-t-[18px]">
        {item.badge && (
          <div className="absolute top-3 left-3 bg-[#dc2626] text-white text-[8px] uppercase tracking-[0.15em] font-extrabold px-2.5 py-0.5 rounded-full border border-red-500/20 shadow-sm z-20">
            {item.badge}
          </div>
        )}
        <div className="absolute top-3 right-3 bg-obs2/80 text-cream text-[9px] font-extrabold px-2.5 py-0.5 rounded-full border border-obs3 shadow-sm flex items-center gap-1 select-none backdrop-blur-md z-20">
          <IconClock size={11} cl="text-[#10b981]" />
          {item.time}m
        </div>
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 select-none z-10"
          />
        ) : (
          <span className="group-hover:scale-110 transition-transform duration-500 flex items-center justify-center select-none z-10">
            <CustomIcon
              symbol={item.emoji}
              size={48}
              cl="w-18 h-18 sm:w-16 sm:h-16 md:w-12 md:h-12 transition-all filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
            />
          </span>
        )}
      </div>

      {/* Lower Details Section */}
      <div className="h-[52%] p-4 sm:p-3.5 flex flex-col justify-between bg-obs2/60 backdrop-blur-xs rounded-b-[18px] z-10">
        <div>
          <div className="flex gap-1.5 mb-1.5 flex-wrap">
            {item.tags.slice(0, 2).map((t) => (
              <span key={t} className="text-[9px] font-extrabold text-[#dc2626] uppercase tracking-widest font-sans">
                {t}
              </span>
            ))}
          </div>
          <h3 className="font-serif text-base sm:text-sm md:text-[15.5px] font-extrabold leading-snug text-cream group-hover:text-ochre transition-colors duration-300 line-clamp-1">
            {item.name}
          </h3>
          <p className="font-sans text-[11px] text-cream/55 leading-relaxed line-clamp-2 mt-1 select-none">
            {item.desc}
          </p>
        </div>
        
        <div className="flex items-center justify-between pt-2.5 border-t border-obs3/60">
          <div className="font-serif font-extrabold text-sm sm:text-xs md:text-[14.5px] text-cream">
            TZS {item.price.toLocaleString()}
          </div>
          <button
            onClick={handleAdd}
            className={`w-8 h-8 rounded-full border border-obs3 flex items-center justify-center transition-all duration-300 select-none cursor-pointer ${
              added
                ? "bg-[#10b981] text-obs shadow-sm scale-105 border-transparent"
                : "bg-[#dc2626] text-obs shadow-sm hover:bg-[#b91c1c] hover:scale-105 active:scale-95 border-transparent"
            }`}
          >
            {added ? <IconCheck size={14} /> : <IconPlus size={14} />}
          </button>
        </div>
      </div>
    </GlowCard>
  );
};

export default MenuCard;
