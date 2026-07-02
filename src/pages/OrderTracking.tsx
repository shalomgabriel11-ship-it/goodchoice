import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { CustomIcon, IconPhone, IconWA } from "../components/Icons";
import { Btn } from "../components/Layout";

export const OrderTracking: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { cart, cartTotal, triggerOrder } = useCart();
  const [step, setStep] = useState(1);
  const [timeLeft, setTimeLeft] = useState(32);
  const navigate = useNavigate();

  // Simulating live order progress every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev < 4) {
          const next = prev + 1;
          setTimeLeft(32 - (next - 1) * 8);
          return next;
        }
        clearInterval(interval);
        setTimeLeft(0);
        return 4;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const steps = [
    { n: 1, label: "Confirmed", desc: "Order received by our kitchen staff" },
    { n: 2, label: "Cooking", desc: "Preparing your delicious traditional meal" },
    { n: 3, label: "En Route", desc: "Rider Faraji is driving your package home" },
    { n: 4, label: "Delivered", desc: "Your meal has safely arrived! Karibuni" }
  ];

  // Default simulated fallback items if cart is empty
  const trackedItems =
    cart.length > 0
      ? cart
      : [
          { name: "Pilau Pambe", qty: 2, price: 8000, emoji: "🍚" },
          { name: "Juice Asili (Jug)", qty: 1, price: 8000, emoji: "🍹" }
        ];

  const totalAmount = cart.length > 0 ? cartTotal : 24000;

  return (
    <div className="pt-[64px] pb-[80px] md:pb-0 min-h-screen bg-obs text-cream animate-[fadeIn_0.5s_ease-out]">
      {/* Header section */}
      <div className="bg-obs2 border-b border-obs3 py-10 px-4 md:px-12 text-center">
        <span className="font-sans text-teal text-[11px] font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-1.5 mb-2">
          <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />
          Live Order Status
        </span>
        <h1 className="font-serif text-[32px] md:text-[48px] text-cream font-light">
          Track Order <span className="italic text-ochre">#GC-{id || "7842"}</span>
        </h1>
        <p className="font-sans text-[13px] text-cream/50 mt-1 font-light">
          Est. Delivery Time:{" "}
          <span className="text-ochre font-semibold">{timeLeft > 0 ? `${timeLeft} Mins` : "Arrived!"}</span>
        </p>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Progress status timeline & Live Map simulation */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-obs2 border border-obs3 rounded-[16px] p-6 md:p-8 shadow-md">
            <h2 className="font-serif text-[20px] text-cream mb-6">Delivery Progress</h2>
            <div className="relative pl-6 border-l border-obs3 space-y-8">
              {steps.map((s) => {
                const isActive = step >= s.n;
                const isCurrent = step === s.n;
                return (
                  <div key={s.n} className="relative">
                    {/* Circle timeline nodes */}
                    <div
                      className={`absolute -left-[34px] top-1 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                        isCurrent
                          ? "bg-ochre border-ochre scale-125 shadow-[0_0_10px_rgba(220,38,38,0.6)]"
                          : isActive
                          ? "bg-teal border-teal"
                          : "bg-obs2 border-obs3"
                      }`}
                    />
                    <div>
                      <h3
                        className={`font-sans text-[13px] font-bold tracking-wide transition-colors ${
                          isActive ? "text-cream" : "text-cream/30"
                        }`}
                      >
                        {s.label}
                      </h3>
                      <p
                        className={`font-sans text-[11px] leading-relaxed transition-colors ${
                          isActive ? "text-cream/50" : "text-cream/20"
                        }`}
                      >
                        {s.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* GPS Tracking Simulator */}
          {step >= 3 && (
            <div className="bg-obs2 border border-obs3 rounded-[16px] overflow-hidden shadow-xl fade-up">
              {/* Virtual map canvas layout */}
              <div className="h-[240px] w-full relative bg-obs overflow-hidden flex items-center justify-center">
                {/* Background radar grid coordinate elements */}
                <div className="absolute inset-0 map-grid opacity-30"></div>

                <div className="absolute w-[340px] h-[340px] rounded-full border border-teal/10 border-dashed animate-[spin_90s_linear_infinite]" />
                <div className="absolute w-[200px] h-[200px] rounded-full border border-teal/15 border-dashed animate-[spin_60s_linear_infinite_reverse]" />
                <div className="absolute w-[100px] h-[100px] rounded-full border border-teal/25 border-dashed animate-[spin_30s_linear_infinite]" />

                {/* Target Home Coordinate */}
                <div className="absolute top-[65%] left-[70%] flex flex-col items-center">
                  <div className="bg-obs3 p-1.5 rounded-full mb-1 border border-teal shadow-[0_0_12px_rgba(15,191,163,0.3)] z-10 relative">
                    <span className="w-2.5 h-2.5 bg-[#e43b5e] rounded-full block" />
                  </div>
                  <span className="font-sans text-[8px] text-cream bg-obs3/90 px-2 py-0.5 rounded border border-obs4 whitespace-nowrap">
                    Your Home
                  </span>
                </div>

                {/* Moving Rider node */}
                <div
                  className={`absolute flex flex-col items-center transition-all duration-[8000ms] ease-linear ${
                    step === 4 ? "top-[65%] left-[70%] scale-0 opacity-0" : "top-[25%] left-[20%]"
                  }`}
                >
                  <div className="bg-ochre text-obs w-8 h-8 flex items-center justify-center rounded-full mb-1 shadow-[0_0_15px_rgba(220,38,38,0.5)] z-10 relative">
                    <CustomIcon symbol="🛵" size={18} cl="text-obs" />
                  </div>
                  <span className="font-sans text-[8px] text-obs font-bold bg-ochre px-2 py-0.5 rounded whitespace-nowrap">
                    Rider Faraji
                  </span>
                </div>
              </div>
              
              {/* Map descriptor bar */}
              <div className="p-3.5 bg-obs3 border-t border-obs3 flex justify-between items-center px-6">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal rounded-full animate-pulse"></span>
                  <span className="font-sans text-[10px] text-cream uppercase tracking-widest font-semibold animate-[fadeIn_0.5s_infinite_alternate]">
                    Live Courier Map
                  </span>
                </div>
                <div className="font-sans text-[9px] text-cream/40 uppercase tracking-wider">
                  Simulating active connection (GPS 4.8G)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: asignee profile & financial summary */}
        <div className="space-y-6">
          {/* Assigned Rider card details */}
          {step >= 3 ? (
            <div className="bg-obs2 border border-obs3 rounded-[16px] p-5 shadow-lg fade-up">
              <div className="font-sans text-[9px] text-terra uppercase tracking-widest font-bold mb-4">
                Assigned Courier
              </div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full bg-ochre flex items-center justify-center text-obs font-serif text-[24px]">
                  FM
                </div>
                <div>
                  <h3 className="font-serif text-[18px] text-cream font-medium">Faraji Mwangi</h3>
                  <p className="font-sans text-[11px] text-cream/40">Bajaj Boxer · MC-482-TZ</p>
                  <p className="font-sans text-[10px] text-teal flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />{" "}
                    {step === 4 ? "Arrived" : "On the Way"}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="tel:0714747693"
                  className="flex items-center justify-center gap-2 h-[42px] bg-obs border border-obs3 text-cream/70 hover:text-cream rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <IconPhone size={12} /> Call Rider
                </a>
                <StatefulButton
                  onClick={triggerOrder}
                  loadingText="Inafungua..."
                  successText="Tayari!"
                  className="flex items-center justify-center gap-2 h-[42px] bg-[#25d366]/10 border border-[#25d366]/20 text-[#25d366] hover:bg-[#25d366]/15 rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider select-none shrink-0"
                >
                  <IconWA size={12} /> WhatsApp
                </StatefulButton>
              </div>
            </div>
          ) : (
            <div className="bg-obs2 border border-obs3 rounded-[16px] p-6 text-center text-cream/30">
              <div className="mb-3 flex justify-center">
                <CustomIcon symbol="👨‍🍳" size={32} cl="text-ochre/50" />
              </div>
              <p className="font-sans text-[11px] leading-relaxed">
                Courier assignation coordinates will be shown here when our chef completes cooking your items.
              </p>
            </div>
          )}

          {/* Active order overview summary */}
          <div className="bg-obs2 border border-obs3 rounded-[16px] p-5 shadow-lg">
            <div className="font-sans text-[9px] text-terra uppercase tracking-widest font-bold mb-4">Order Items</div>
            <div className="space-y-3.5 mb-5 max-h-[220px] overflow-y-auto pr-1">
              {trackedItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded bg-obs border border-obs3 flex items-center justify-center">
                      <CustomIcon symbol={item.emoji || "🍽️"} size={18} cl="text-ochre" />
                    </span>
                    <div>
                      <h4 className="font-sans text-[12px] text-cream font-medium leading-tight">{item.name}</h4>
                      <p className="font-sans text-[10px] text-cream/40">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <div className="font-sans text-[12px] text-cream/75">
                    TZS {((item.price * item.qty) / 1000).toFixed(0)}k
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-obs3 pt-4 space-y-2">
              <div className="flex justify-between text-[11px] font-sans text-cream/50">
                <span>Subtotal</span>
                <span>TZS {(totalAmount / 1000).toFixed(0)}k</span>
              </div>
              <div className="flex justify-between text-[11px] font-sans text-cream/50">
                <span>Delivery Cargo</span>
                <span>TZS 3k</span>
              </div>
              <div className="flex justify-between text-[12px] font-sans text-ochre font-bold pt-1.5 border-t border-obs3/50">
                <span>Total Charge</span>
                <span>TZS {((totalAmount + 3000) / 1000).toFixed(0)}k</span>
              </div>
            </div>
          </div>

          <Btn variant="dark" className="w-full h-[46px] text-[11px] tracking-widest font-bold" onClick={() => navigate("/")}>
            Back to Home
          </Btn>
        </div>
      </div>
    </div>
  );
};
export default OrderTracking;
