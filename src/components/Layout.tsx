import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import {
  IconMenu,
  IconCart,
  IconX,
  IconWA,
  IconPhone,
  IconHome,
  IconList,
  IconUsers,
  IconMapPin,
  IconInstagram,
  IconShield,
  IconClock,
  IconDineIn,
  IconScooter,
  IconCatering,
  Stars,
  CustomIcon
} from "./Icons";
import { NotificationBell } from "./NotificationBell";

export const TopNav: React.FC = () => {
  const { cartCount, triggerOrder } = useCart();
  const navigate = useNavigate();
  const loc = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loc.pathname.startsWith("/order")) return null;

  const links = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/catering", label: "Catering" },
    { to: "/gallery", label: "Gallery" },
    { to: "/contact", label: "Contact" }
  ];

  return (
    <>
      <nav
        className={`h-[64px] fixed top-0 left-0 w-full z-40 flex items-center justify-between px-4 md:px-12 transition-all duration-300 ${
          scrolled ? "bg-obs/95 backdrop-blur-md border-b border-obs3 shadow-sm" : "bg-obs border-b border-obs3"
        }`}
      >
        <div className="md:hidden">
          <button onClick={() => setMenuOpen((o) => !o)} className="text-cream/70 hover:text-cream">
            {menuOpen ? <IconX size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
        <Link
          to="/"
          className="flex items-center gap-2.5 absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 whitespace-nowrap group"
        >
          <img
            src="https://lh3.googleusercontent.com/d/1r8Oa2VpCqga4pSnveUou3fD4itjEJB4m"
            alt="Good Choice"
            className="h-9 w-9 object-contain rounded-full bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <span className="font-serif text-[20px] font-semibold text-cream">
            Good <span className="text-ochre font-normal italic">Choice</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`font-sans text-[11px] tracking-[0.12em] uppercase transition-colors ${
                loc.pathname === l.to ? "text-ochre font-bold" : "text-cream2 hover:text-cream font-medium"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <NotificationBell />
          <div className="relative cursor-pointer text-cream2 hover:text-cream" onClick={() => navigate("/cart")}>
            <IconCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-ochre text-white w-[18px] h-[18px] rounded-full text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <a
            href="https://wa.me/message/OXKTOKYS2L7NC1"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1.5 bg-teal text-white py-[9px] px-[16px] rounded-[12px] font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-teal2 transition-colors shadow-sm"
          >
            <IconWA size={14} />
            Order Now
          </a>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-obs pt-[64px]" onClick={() => setMenuOpen(false)}>
          <div className="flex flex-col px-6 py-8 gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-serif text-[32px] font-light text-cream py-3 border-b border-obs3 hover:text-ochre transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-3">
              <StatefulButton
                onClick={triggerOrder}
                loadingText="Inafungua..."
                successText="Tayari!"
                className="flex items-center justify-center gap-2 h-[50px] bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider w-full text-center select-none"
              >
                <IconWA size={18} /> Order on WhatsApp
              </StatefulButton>
              <a
                href="tel:0714747693"
                className="flex items-center justify-center gap-2 h-[50px] bg-obs2 border border-obs3 text-cream rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider"
              >
                <IconPhone size={16} /> 0714 747 693
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

import { FloatingDock } from "@/components/ui/floating-dock";

export const BottomNav: React.FC = () => {
  const loc = useLocation();
  if (loc.pathname.startsWith("/order")) return null;

  return <FloatingDock />;
};

export const Footer: React.FC = () => (
  <footer className="bg-obs border-t border-obs3 pt-14 pb-[90px] md:pb-10 px-4 md:px-12">
    <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
      <div className="col-span-2 md:col-span-1">
        <div className="mb-3">
          <div className="flex items-center gap-3 mb-2.5">
            <img
              src="https://lh3.googleusercontent.com/d/1r8Oa2VpCqga4pSnveUou3fD4itjEJB4m"
              alt="Good Choice"
              className="h-10 w-10 object-contain rounded-full bg-white p-0.5 shadow-md"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="mb-1">
                <Stars n={3} />
              </div>
              <h3 className="font-serif text-[24px] font-semibold text-cream leading-none">
                Good <span className="text-ochre italic">Choice</span>
              </h3>
            </div>
          </div>
          <p className="font-sans text-[11px] text-terra uppercase tracking-widest font-bold">Restaurant & Catering</p>
        </div>
        <p className="font-sans text-[12px] text-cream/50 leading-relaxed max-w-[220px] mt-3">
          Traditional Tanzanian cuisine cooked with heart, served fresh daily in Mbeya City.
        </p>
        <a
          href="https://www.instagram.com/goodchoicerestaurant4"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 mt-4 font-sans text-[12px] text-cream/50 hover:text-ochre transition-colors"
        >
          <IconInstagram size={14} /> @goodchoicerestaurant4
        </a>
      </div>
      <div>
        <h4 className="font-sans text-[10px] font-bold text-terra uppercase tracking-[0.2em] mb-5">Navigate</h4>
        <ul className="space-y-3 font-sans text-[13px] text-cream/60">
          <li>
            <Link to="/menu" className="hover:text-ochre transition-colors">
              Full Menu
            </Link>
          </li>
          <li>
            <Link to="/catering" className="hover:text-ochre transition-colors">
              Catering
            </Link>
          </li>
          <li>
            <Link to="/gallery" className="hover:text-ochre transition-colors">
              Gallery
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-ochre transition-colors">
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h4 className="font-sans text-[10px] font-bold text-terra uppercase tracking-[0.2em] mb-5">Hours</h4>
        <ul className="space-y-2.5 font-sans text-[12px] text-cream/60">
          <li className="flex justify-between gap-4">
            <span>Mon – Sun</span>
            <span className="text-cream">7:00 AM – 10:00 PM</span>
          </li>
          <li className="pt-1 text-teal flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse inline-block"></span>Open Now
          </li>
          <li className="font-sans text-[11px] text-cream/35 pt-1">Open every day including public holidays</li>
        </ul>
      </div>
      <div>
        <h4 className="font-sans text-[10px] font-bold text-terra uppercase tracking-[0.2em] mb-5">Find Us</h4>
        <ul className="space-y-3 font-sans text-[12px] text-cream/60">
          <li className="flex items-start gap-2.5">
            <IconMapPin size={14} cl="text-ochre mt-0.5 shrink-0" />
            Mbeya Mjini, karibu na Mahakama Kuu, Mbeya, Tanzania
          </li>
          <li className="flex items-center gap-2.5">
            <IconPhone size={14} cl="text-ochre shrink-0" />
            0714 747 693
          </li>
          <li>
            <a
              href="https://wa.me/message/OXKTOKYS2L7NC1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-[#25d366] transition-colors"
            >
              <IconWA size={14} cl="text-[#25d366] shrink-0" />
              WhatsApp Us
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-[1200px] mx-auto border-t border-obs3 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-cream/25 text-[11px] font-sans">
      <p>© 2026 Good Choice Restaurant. All rights reserved. Mbeya, Tanzania.</p>
      <div className="flex items-center gap-5">
        <span className="flex items-center gap-1.5">
          <IconShield size={13} cl="text-teal/50" /> Halal Certified
        </span>
        <a
          href="https://www.instagram.com/goodchoicerestaurant4"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-cream/50"
        >
          Instagram
        </a>
      </div>
    </div>
  </footer>
);

export const FloatingWA: React.FC = () => (
  <a
    href="https://wa.me/message/OXKTOKYS2L7NC1"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed z-50 bottom-[76px] md:bottom-8 right-4 md:right-8 w-[52px] h-[52px] rounded-full bg-[#25d366] text-white shadow-xl flex items-center justify-center hover:scale-110 transition-transform"
  >
    <IconWA size={24} />
  </a>
);

export const Btn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "teal" | "outline" | "dark" }> = ({
  children,
  variant = "primary",
  className = "",
  ...p
}) => {
  const base =
    "inline-flex items-center justify-center font-sans uppercase tracking-wider text-[11px] font-semibold transition-all duration-200 rounded-btn gap-2 cursor-pointer";
  const styles = {
    primary: "bg-ochre text-obs hover:bg-ochre2 py-[10px] px-[20px]",
    teal: "bg-teal text-obs hover:bg-[#12d3b5] py-[10px] px-[20px]",
    outline: "border border-ochre text-ochre hover:bg-ochre hover:text-obs py-[9px] px-[19px]",
    dark: "bg-obs2 text-cream hover:bg-obs3 border border-obs3 py-[9px] px-[18px]"
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...p}>
      {children}
    </button>
  );
};
