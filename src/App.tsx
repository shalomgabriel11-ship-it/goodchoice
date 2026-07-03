import React, { useEffect } from "react";
import { HashRouter, Routes, Route, useNavigate } from "react-router-dom";
import { CartProvider, useCart } from "./context/CartContext";
import { TopNav, BottomNav } from "./components/Layout";
import { Home } from "./pages/Home";
import { MenuPage } from "./pages/Menu";
import { Catering } from "./pages/Catering";
import { Gallery } from "./pages/Gallery";
import { Contact } from "./pages/Contact";
import { OrderTracking } from "./pages/OrderTracking";
import { CartPage } from "./pages/Cart";
import { CustomIcon } from "./components/Icons";

const AppContent: React.FC = () => {
  const { showTrackToast, setShowTrackToast, triggerOrder } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    // Intercept clicks on links that trigger whatsapp orders to show order tracking banner
    const handleGlobalClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (
        anchor &&
        anchor.href &&
        (anchor.href.includes("wa.me/message/OXKTOKYS2L7NC1") || anchor.href.includes("tel:0714747693"))
      ) {
        // We let the link open in a new tab, but also activate tracking indicators
        setShowTrackToast(true);
      }
    };
    document.addEventListener("click", handleGlobalClick);
    return () => document.removeEventListener("click", handleGlobalClick);
  }, [setShowTrackToast]);

  return (
    <div className="relative min-h-screen bg-obs text-cream selection:bg-ochre selection:text-obs">
      <TopNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/catering" element={<Catering />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/order/:id" element={<OrderTracking />} />
      </Routes>
      <BottomNav />

      {/* Glassmorphic Toast Notification for Delivery Tracking */}
      {showTrackToast && (
        <div className="fixed top-20 right-4 left-4 md:right-8 md:left-auto md:w-[380px] bg-obs2/95 border border-ochre/30 backdrop-blur-md p-5 rounded-[16px] shadow-2xl z-[9999] animate-[fadeUp_0.3s_ease-out] flex gap-4 text-cream">
          <div className="shrink-0">
            <CustomIcon symbol="🛵" size={32} cl="text-ochre" />
          </div>
          <div className="flex-1 text-left">
            <h4 className="font-serif text-[16px] text-cream font-medium leading-tight mb-1">Track Delivery</h4>
            <p className="font-sans text-[11px] text-cream/60 leading-relaxed mb-3 font-light">
              Your order request is received! Check and track our simulated live courier routing progress.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowTrackToast(false);
                  navigate("/order/7842");
                }}
                className="h-8 px-4 bg-ochre text-obs rounded-btn font-sans text-[10px] font-bold uppercase tracking-wider hover:bg-ochre2 transition-colors cursor-pointer"
              >
                Track Order
              </button>
              <button
                onClick={() => setShowTrackToast(false)}
                className="h-8 px-3 border border-obs3 text-cream/55 hover:text-cream rounded-btn font-sans text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </CartProvider>
  );
}
