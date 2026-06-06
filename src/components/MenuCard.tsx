import React, { useState } from "react";
import { MenuItem } from "../types";
import { useCart } from "../context/CartContext";
import { CustomIcon, IconPlus, IconCheck, IconClock } from "./Icons";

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
    <div
      onClick={() => onClick(item)}
      className={`relative aspect-square bg-obs3 rounded-card overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-ochre/30 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] group flex flex-col justify-between border border-obs4/80 ${className}`}
    >
      <div className="h-[48%] w-full bg-gradient-to-br from-obs4/50 to-obs2 relative flex items-center justify-center overflow-hidden border-b border-obs4">
        {item.badge && (
          <div className="absolute top-2.5 left-2.5 bg-ochre text-obs text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-sm border border-ochre2/20">
            {item.badge}
          </div>
        )}
        <div className="absolute top-2.5 right-2.5 bg-obs2/90 text-cream2 text-[9px] font-bold px-2 py-0.5 rounded-chip border border-obs4 shadow flex items-center gap-1">
          <IconClock size={10} cl="text-teal2" />
          {item.time}m
        </div>
        <span className="group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
          <CustomIcon
            symbol={item.emoji}
            size={44}
            cl="w-16 h-16 sm:w-14 sm:h-14 md:w-11 md:h-11 text-ochre2/80 group-hover:text-ochre2 transition-all"
          />
        </span>
      </div>
      <div className="h-[52%] p-4 sm:p-3.5 flex flex-col justify-between">
        <div>
          <div className="flex gap-1.5 mb-1.5 flex-wrap">
            {item.tags.slice(0, 2).map((t) => (
              <span key={t} className="text-[10px] md:text-[9px] font-bold text-ochre uppercase tracking-wider">
                {t}
              </span>
            ))}
          </div>
          <h3 className="font-serif text-lg sm:text-base md:text-[15px] font-semibold leading-snug text-cream group-hover:text-ochre2 transition-colors line-clamp-1">
            {item.name}
          </h3>
          <p className="font-sans text-sm sm:text-xs md:text-[11px] text-cream2/55 leading-relaxed line-clamp-2 mt-1 sm:mt-0">
            {item.desc}
          </p>
        </div>
        <div className="flex items-center justify-between pt-2.5 border-t border-obs4/50">
          <div className="font-serif font-bold text-base sm:text-sm md:text-[14px] text-cream">
            TZS {item.price.toLocaleString()}
          </div>
          <button
            onClick={handleAdd}
            className={`w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
              added ? "bg-teal text-obs scale-110" : "bg-ochre text-obs hover:bg-ochre2"
            }`}
          >
            {added ? <IconCheck size={16} /> : <IconPlus size={16} />}
          </button>
        </div>
      </div>
    </div>
  );
};
export default MenuCard;
