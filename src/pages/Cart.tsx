import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { 
  IconCart, 
  IconX, 
  IconWA, 
  IconPlus, 
  IconMinus, 
  IconClock, 
  IconDineIn, 
  IconScooter, 
  IconMapPin, 
  IconPhone, 
  Stars 
} from "../components/Icons";

const KangaBorder: React.FC<{ flip?: boolean; className?: string }> = ({ flip = false, className = "" }) => (
  <div 
    className={`w-full h-3 bg-repeat-x opacity-90 ${className}`} 
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='12' viewBox='0 0 24 12'%3E%3Cpath d='M0 ${flip ? 0 : 12} L12 ${flip ? 12 : 0} L24 ${flip ? 0 : 12} Z' fill='%23C1272D'/%3E%3Ccircle cx='12' cy='${flip ? 4 : 8}' r='1.8' fill='%23FFFFFF'/%3E%3C/svg%3E")`,
      backgroundSize: '24px 12px'
    }} 
  />
);

export const CartPage: React.FC = () => {
  const { cart, updateQty, removeFromCart, clearCart, cartTotal, cartCount, setShowTrackToast } = useCart();
  const navigate = useNavigate();

  // Form states
  const [orderType, setOrderType] = useState<"delivery" | "dine_in" | "pickup">("delivery");
  const [reserveTable, setReserveTable] = useState(false);
  
  // Dine-in/Table details
  const [guestCount, setGuestCount] = useState("2");
  const [tablePreference, setTablePreference] = useState("Any Available / Sehemu Yoyote");
  
  // General info
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [orderTime, setOrderTime] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash / Fedha Taslimu");
  const [extraNotes, setExtraNotes] = useState("");
  
  // Validation error state
  const [errors, setErrors] = useState<Record<string, string>>({});

  const deliveryFee = orderType === "delivery" ? 3000 : 0;
  const grandTotal = cartTotal + deliveryFee;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!customerName.trim()) {
      newErrors.customerName = "Jina lako linahitajika / Name is required";
    }
    if (!customerPhone.trim()) {
      newErrors.customerPhone = "Namba ya simu inahitajika / Phone is required";
    }
    if (orderType === "delivery" && !deliveryLocation.trim()) {
      newErrors.deliveryLocation = "Sehemu ya kuletewa chakula inahitajika / Delivery address is required";
    }
    if (!orderTime.trim()) {
      newErrors.orderTime = "Muda wa agizo unahitajika / Order time is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitOrder = () => {
    if (!validateForm()) {
      const firstError = Object.keys(errors)[0];
      const element = document.getElementById(firstError);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    // Build the beautiful Swahili & English formatted WhatsApp Message
    const restaurantPhone = "255714747693";
    
    let message = `🍽️ *AGIZO MPYA - GOOD CHOICE RESTAURANT* 🍽️\n`;
    message += `==================================\n\n`;
    
    message += `👤 *MTEJA / CUSTOMER:* \n`;
    message += `• *Jina/Name:* ${customerName}\n`;
    message += `• *Simu/Phone:* ${customerPhone}\n\n`;

    message += `📦 *HUDUMA / SERVICE:* \n`;
    const typeLabel = 
      orderType === "delivery" ? "🚀 Delivery (Niletee Chakula)" : 
      orderType === "dine_in" ? "🍽️ Dine-In (Kula Hapa)" : "🛍️ Takeaway / Pickup (Nitakuja Kuchukua)";
    message += `• *Aina/Type:* ${typeLabel}\n`;
    message += `• *Muda/Time:* ${orderTime}\n`;
    
    if (orderType === "delivery") {
      message += `• *Mahali/Location:* ${deliveryLocation}\n`;
    }
    message += `\n`;

    if (orderType === "dine_in" && reserveTable) {
      message += `📅 *HIFADHI YA MEZA / TABLE RESERVATION:* \n`;
      message += `• *Hifadhi Meza:* Ndio / Yes\n`;
      message += `• *Idadi ya Wageni / Guests:* ${guestCount} people\n`;
      message += `• *Sehemu Inayopendelewa / Placement:* ${tablePreference}\n\n`;
    }

    message += `🛒 *VYAKULA / ORDERED ITEMS:* \n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}* \n`;
      message += `   Qty: ${item.qty} x TZS ${item.price.toLocaleString()} = *TZS ${(item.price * item.qty).toLocaleString()}*\n`;
      if (item.badge) {
        message += `   _(${item.badge})_\n`;
      }
    });
    message += `\n`;

    message += `==================================\n`;
    message += `💵 *HESABU YA MALIPO / BILL:* \n`;
    message += `• *Subtotal:* TZS ${cartTotal.toLocaleString()}\n`;
    if (orderType === "delivery") {
      message += `• *Delivery Fee:* TZS ${deliveryFee.toLocaleString()}\n`;
    }
    message += `• *JUMLA KUU / TOTAL:* *TZS ${grandTotal.toLocaleString()}*\n\n`;

    message += `💳 *MALIPO / PAYMENT:* \n`;
    message += `• *Njia ya Malipo:* ${paymentMethod}\n`;
    message += `_(Malipo yatafanyika kwa Cash au M-Pesa/TigoPesa baada ya kukamilisha agizo WhatsApp)_\n\n`;

    if (extraNotes.trim()) {
      message += `📝 *MAONI YA ZIADA / NOTES:* \n`;
      message += `"${extraNotes}"\n\n`;
    }

    message += `Asante kwa kuchagua Good Choice! Tunaleta ladha halisi ya Mbeya. 🙏✨`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${restaurantPhone}?text=${encodedMessage}`;

    // Display a smooth loader, trigger tracking toast, and redirect to WhatsApp
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        window.open(whatsappUrl, "_blank");
        setShowTrackToast(true);
        // Clear cart so that client stays clean after submission
        clearCart();
        navigate("/order/7842");
        resolve();
      }, 1500);
    });
  };

  return (
    <div className="pt-[80px] pb-24 min-h-screen bg-obs text-cream">
      <KangaBorder className="mb-8" />
      
      <div className="max-w-[1200px] mx-auto px-4 md:px-12">
        {/* Header */}
        <div className="mb-8 text-left animate-[fadeIn_0.4s_ease-out]">
          <div className="flex items-center gap-2 text-[11px] font-sans font-bold uppercase tracking-widest text-[#dc2626] mb-1">
            <span>Good Choice Restaurant</span>
            <span>•</span>
            <span>Mbeya City</span>
          </div>
          <h1 className="font-serif text-[36px] md:text-[44px] font-bold text-cream leading-tight">
            Agizo Lako <span className="text-[#dc2626] font-normal italic">&</span> Kikapu Chako
          </h1>
          <p className="font-sans text-[12px] text-cream2 max-w-xl leading-relaxed font-light mt-1">
            Chagua vyakula vyako vyenye ladha murua na ukamilishe agizo lako kupitia WhatsApp. Tunapokea oda sasa hivi.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-obs2 border border-obs3 rounded-[16px] p-12 text-center max-w-xl mx-auto shadow-sm animate-[fadeUp_0.4s_ease-out] mt-12">
            <div className="text-5xl mb-4">🛒</div>
            <h3 className="font-serif text-[24px] font-bold text-cream">Kikapu chako kipo wazi</h3>
            <p className="font-sans text-[12px] text-cream2 mt-2 max-w-sm mx-auto leading-relaxed font-light">
              Inaonekana bado hujaongeza chakula chochote kitamu kwenye kikapu chako cha agizo.
            </p>
            <Link
              to="/menu"
              className="mt-6 inline-flex items-center justify-center bg-[#dc2626] text-white font-sans text-xs font-bold uppercase tracking-widest rounded-full py-3.5 px-8 hover:bg-[#b91c1c] transition-all cursor-pointer shadow-xs"
            >
              Angalia Menu ya Chakula
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side: Cart items list */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-obs2 border border-obs3 rounded-[16px] p-5 md:p-6 shadow-sm">
                <div className="flex justify-between items-center pb-4 border-b border-obs3 mb-4">
                  <h3 className="font-serif text-[20px] font-bold text-cream flex items-center gap-2">
                    <span>Vyakula Ulivyochagua</span>
                    <span className="font-sans text-[11px] bg-[#dc2626]/10 text-[#dc2626] px-2.5 py-0.5 rounded-full font-bold">
                      {cartCount} Items
                    </span>
                  </h3>
                  <button 
                    onClick={clearCart}
                    className="font-sans text-[10px] font-bold uppercase tracking-wider text-cream2 hover:text-[#dc2626] transition-colors"
                  >
                    Ondoa Vyote
                  </button>
                </div>

                <div className="divide-y divide-obs3">
                  {cart.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4 first:pt-0 last:pb-0 items-start md:items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover bg-obs shadow-sm shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-[15px] md:text-[16px] font-bold text-cream truncate leading-tight">
                            {item.name}
                          </h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-cream2 hover:text-[#dc2626] p-1 transition-colors"
                            aria-label="Remove item"
                          >
                            <IconX size={14} />
                          </button>
                        </div>
                        {item.badge && (
                          <span className="inline-block mt-0.5 bg-[#dc2626]/5 text-[#dc2626] border border-[#dc2626]/10 text-[9px] font-extrabold uppercase px-1.5 py-0.2 rounded-sm tracking-widest scale-95 origin-left">
                            {item.badge}
                          </span>
                        )}
                        <p className="font-mono text-[11px] text-cream2 mt-1 font-bold">
                          TZS {item.price.toLocaleString()}
                        </p>

                        {/* Mobile Qty Selector inside info */}
                        <div className="flex md:hidden items-center justify-between mt-3.5 pt-1 border-t border-obs3/30">
                          <div className="flex items-center gap-2.5 bg-obs border border-obs3 rounded-full p-1 max-w-[100px]">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              className="w-6 h-6 rounded-full hover:bg-obs3/50 flex items-center justify-center text-cream"
                            >
                              <IconMinus size={11} />
                            </button>
                            <span className="font-mono text-[12px] font-bold text-cream w-4 text-center">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="w-6 h-6 rounded-full hover:bg-obs3/50 flex items-center justify-center text-cream"
                            >
                              <IconPlus size={11} />
                            </button>
                          </div>
                          <span className="font-mono text-[13px] font-extrabold text-[#dc2626]">
                            TZS {(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Desktop Qty Selector & Total Price */}
                      <div className="hidden md:flex items-center gap-6 shrink-0">
                        <div className="flex items-center gap-3 bg-obs border border-obs3 rounded-full p-1.5">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-7 h-7 rounded-full hover:bg-obs3/50 flex items-center justify-center text-cream"
                          >
                            <IconMinus size={12} />
                          </button>
                          <span className="font-mono text-[13px] font-bold text-cream w-5 text-center">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-7 h-7 rounded-full hover:bg-obs3/50 flex items-center justify-center text-cream"
                          >
                            <IconPlus size={12} />
                          </button>
                        </div>
                        <div className="text-right w-24">
                          <p className="font-mono text-[14px] font-extrabold text-[#dc2626]">
                            TZS {(item.price * item.qty).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Table reservation section inside left column to keep layout highly intuitive */}
              <div className="bg-obs2 border border-obs3 rounded-[16px] p-5 md:p-6 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-obs3 mb-4">
                  <div>
                    <h3 className="font-serif text-[18px] md:text-[20px] font-bold text-cream">
                      Hifadhi ya Meza <span className="text-cream2 font-normal">&</span> Dine-In
                    </h3>
                    <p className="font-sans text-[11px] text-cream2 mt-0.5 leading-relaxed font-light">
                      Ungependa pia kuweka akiba ya meza hapa Good Choice Restaurant kwa ajili yako na wageni wako?
                    </p>
                  </div>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={reserveTable}
                      onChange={(e) => {
                        setReserveTable(e.target.checked);
                        if (e.target.checked) {
                          setOrderType("dine_in");
                        }
                      }}
                      className="sr-only peer" 
                      id="reserveTableToggle"
                    />
                    <label htmlFor="reserveTableToggle" className="w-11 h-6 bg-obs3 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal cursor-pointer"></label>
                  </div>
                </div>

                {reserveTable && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 animate-[fadeIn_0.3s_ease-out]">
                    <div>
                      <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1.5">
                        Idadi ya Wageni / Number of Guests
                      </label>
                      <select
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        className="w-full bg-obs border border-obs3 rounded-btn px-3 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none"
                      >
                        <option value="1">Mtu 1 / 1 Person</option>
                        <option value="2">Watu 2 / 2 People</option>
                        <option value="3">Watu 3 / 3 People</option>
                        <option value="4">Watu 4 / 4 People</option>
                        <option value="5">Watu 5 / 5 People</option>
                        <option value="6">Watu 6 / 6 People</option>
                        <option value="7-8">Watu 7 - 8 / 7-8 People</option>
                        <option value="9+">Watu 9+ / Group Platter 9+ People</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1.5">
                        Eneo Unalolipenda / Table Placement
                      </label>
                      <select
                        value={tablePreference}
                        onChange={(e) => setTablePreference(e.target.value)}
                        className="w-full bg-obs border border-obs3 rounded-btn px-3 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none"
                      >
                        <option value="Any Available / Sehemu Yoyote">Sehemu Yoyote / Any Available</option>
                        <option value="Indoor Main Hall / Ukumbi wa Ndani">Ukumbi wa Ndani / Indoor Main Hall</option>
                        <option value="Garden Terrace / Bustanini">Bustanini / Garden Terrace</option>
                        <option value="Window Side / Karibu na Dirisha">Karibu na Dirisha / Window Side</option>
                        <option value="Private VIP Section / Eneo la VIP">Eneo la VIP / Private VIP Area</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 bg-teal/5 border border-teal/15 rounded-btn p-3 mt-1 text-left flex gap-3.5 items-start">
                      <span className="text-xl shrink-0">📅</span>
                      <div>
                        <h4 className="font-serif text-[13px] font-bold text-teal leading-tight mb-0.5">Table Reservation is Free!</h4>
                        <p className="font-sans text-[11px] text-cream2 leading-relaxed">
                          Hatutozi malipo yoyote kwa ajili ya kuweka meza. Unalipia tu vyakula utakavyoagiza. Tutahakikisha meza ipo tayari ukifika!
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right side: Customer Info & Order Summary */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Form Input fields */}
              <div className="bg-obs2 border border-obs3 rounded-[16px] p-5 md:p-6 shadow-sm text-left">
                <h3 className="font-serif text-[20px] font-bold text-cream pb-3 border-b border-obs3 mb-4">
                  Taarifa za Uwasilishaji
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1.5">
                      Aina ya Huduma / Order Type
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOrderType("delivery");
                          setReserveTable(false);
                        }}
                        className={`py-2 px-1 text-center rounded-btn font-sans text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                          orderType === "delivery"
                            ? "bg-[#dc2626] text-white border-[#dc2626]"
                            : "bg-obs text-cream2 border-obs3 hover:border-cream2"
                        }`}
                      >
                        <IconScooter size={14} />
                        Delivery
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOrderType("dine_in");
                          // Enable table reservation automatically for dine-in if preferred
                        }}
                        className={`py-2 px-1 text-center rounded-btn font-sans text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                          orderType === "dine_in"
                            ? "bg-[#dc2626] text-white border-[#dc2626]"
                            : "bg-obs text-cream2 border-obs3 hover:border-cream2"
                        }`}
                      >
                        <IconDineIn size={14} />
                        Kula Hapa
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setOrderType("pickup");
                          setReserveTable(false);
                        }}
                        className={`py-2 px-1 text-center rounded-btn font-sans text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                          orderType === "pickup"
                            ? "bg-[#dc2626] text-white border-[#dc2626]"
                            : "bg-obs text-cream2 border-obs3 hover:border-cream2"
                        }`}
                      >
                        <IconClock size={14} />
                        Pickup
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="customerName" className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1">
                      Jina Lako / Your Name <span className="text-[#dc2626]">*</span>
                    </label>
                    <input
                      type="text"
                      id="customerName"
                      placeholder="Mfano: Gabriel Shalom"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: "" }));
                      }}
                      className={`w-full bg-obs border rounded-btn px-3.5 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none ${
                        errors.customerName ? "border-red-500" : "border-obs3"
                      }`}
                    />
                    {errors.customerName && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.customerName}</p>}
                  </div>

                  <div>
                    <label htmlFor="customerPhone" className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1">
                      Namba ya Simu / WhatsApp Number <span className="text-[#dc2626]">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[11px] text-cream2 font-bold select-none">+255</span>
                      <input
                        type="tel"
                        id="customerPhone"
                        placeholder="714 747 693"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          if (errors.customerPhone) setErrors((prev) => ({ ...prev, customerPhone: "" }));
                        }}
                        className={`w-full bg-obs border rounded-btn pl-14 pr-3.5 py-2 text-cream font-sans text-xs font-medium focus:ring-1 focus:ring-[#dc2626] focus:outline-none ${
                          errors.customerPhone ? "border-red-500" : "border-obs3"
                        }`}
                      />
                    </div>
                    {errors.customerPhone && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.customerPhone}</p>}
                  </div>

                  {orderType === "delivery" && (
                    <div>
                      <label htmlFor="deliveryLocation" className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1">
                        Sehemu ya kuletewa / Delivery Location <span className="text-[#dc2626]">*</span>
                      </label>
                      <textarea
                        id="deliveryLocation"
                        placeholder="Mtaa, Eneo la nyumba yako, ofisi, au alama yoyote ya karibu katika jiji la Mbeya..."
                        rows={2}
                        value={deliveryLocation}
                        onChange={(e) => {
                          setDeliveryLocation(e.target.value);
                          if (errors.deliveryLocation) setErrors((prev) => ({ ...prev, deliveryLocation: "" }));
                        }}
                        className={`w-full bg-obs border rounded-btn px-3.5 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none resize-none ${
                          errors.deliveryLocation ? "border-red-500" : "border-obs3"
                        }`}
                      />
                      {errors.deliveryLocation && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.deliveryLocation}</p>}
                    </div>
                  )}

                  <div>
                    <label htmlFor="orderTime" className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1">
                      {orderType === "delivery" ? "Muda wa kuletewa / Delivery Time" : orderType === "pickup" ? "Muda wa Kuchukua / Pickup Time" : "Muda wa Kufika / Arrival Time"} <span className="text-[#dc2626]">*</span>
                    </label>
                    <input
                      type="text"
                      id="orderTime"
                      placeholder="Mfano: Leo saa 2:30 Usiku, au Sasa Hivi"
                      value={orderTime}
                      onChange={(e) => {
                        setOrderTime(e.target.value);
                        if (errors.orderTime) setErrors((prev) => ({ ...prev, orderTime: "" }));
                      }}
                      className={`w-full bg-obs border rounded-btn px-3.5 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none ${
                        errors.orderTime ? "border-red-500" : "border-obs3"
                      }`}
                    />
                    {errors.orderTime && <p className="text-[10px] text-red-500 mt-1 font-medium">{errors.orderTime}</p>}
                  </div>

                  <div>
                    <label className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1.5">
                      Njia ya Malipo / Payment Method
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-obs border border-obs3 rounded-btn px-3 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none"
                    >
                      <option value="Cash / Fedha Taslimu">Fedha Taslimu (Cash) on Delivery / Dine-in</option>
                      <option value="Mobile Money (M-Pesa / Tigo Pesa / Airtel Money)">Mobile Money (Lipa kwa Simu via WhatsApp)</option>
                    </select>
                    <p className="font-sans text-[10px] text-cream2 mt-1 leading-normal">
                      Tutakutumia namba ya Lipa au namba ya Simu kwa ajili ya kukamilisha malipo mara tu tutakapothibitisha agizo lako kwenye WhatsApp.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="extraNotes" className="block font-sans text-[11px] font-bold uppercase tracking-wider text-cream mb-1">
                      Maoni ya Ziada / Special Notes (Optional)
                    </label>
                    <textarea
                      id="extraNotes"
                      placeholder="Mfano: Chakula kisiwe na pilipili kali, weka chumvi ya wastani..."
                      rows={2}
                      value={extraNotes}
                      onChange={(e) => setExtraNotes(e.target.value)}
                      className="w-full bg-obs border border-obs3 rounded-btn px-3.5 py-2 text-cream font-sans text-xs focus:ring-1 focus:ring-[#dc2626] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Order total amount card & CTA button */}
              <div className="bg-obs2 border border-obs3 rounded-[16px] p-5 md:p-6 shadow-md text-left">
                <h3 className="font-serif text-[18px] font-bold text-cream pb-3 border-b border-obs3 mb-4">
                  Muhtasari wa Malipo
                </h3>

                <div className="space-y-3 font-sans text-xs mb-6">
                  <div className="flex justify-between items-center text-cream2">
                    <span>Jumla ya Vyakula / Food Subtotal</span>
                    <span className="font-mono font-bold text-cream">TZS {cartTotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between items-center text-cream2">
                    <span>Aina ya Huduma / Service Type</span>
                    <span className="font-semibold text-cream capitalize">{orderType === "dine_in" ? "Dine-In" : orderType}</span>
                  </div>

                  {orderType === "delivery" && (
                    <div className="flex justify-between items-center text-cream2">
                      <span>Gharama ya Usafiri / Delivery Fee</span>
                      <span className="font-mono font-bold text-cream">TZS {deliveryFee.toLocaleString()}</span>
                    </div>
                  )}

                  {reserveTable && (
                    <div className="flex justify-between items-center text-cream2">
                      <span>Gharama ya Kuhifadhi Meza / Reservation Fee</span>
                      <span className="font-semibold text-teal uppercase tracking-wider text-[10px] bg-teal/10 px-2 py-0.5 rounded-full font-bold">
                        BURE / FREE
                      </span>
                    </div>
                  )}

                  <div className="h-px bg-obs3 my-3"></div>

                  <div className="flex justify-between items-center">
                    <span className="font-serif text-[15px] font-bold text-cream">Jumla Kuu / Grand Total</span>
                    <span className="font-mono text-[18px] font-extrabold text-[#dc2626]">
                      TZS {grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <StatefulButton
                  onClick={handleSubmitOrder}
                  loadingText="Inafungua WhatsApp..."
                  successText="Agizo Limefunguliwa!"
                  className="flex items-center justify-center gap-2.5 w-full h-[52px] bg-[#25d366] hover:bg-[#20ba5a] text-white rounded-xl font-sans text-[12px] font-extrabold uppercase tracking-widest cursor-pointer shadow-lg shadow-[#25d366]/20 select-none"
                >
                  <IconWA size={18} />
                  Kamilisha Agizo via WhatsApp
                </StatefulButton>

                <p className="font-sans text-[10px] text-cream2 text-center mt-3 leading-relaxed">
                  Bonyeza kukamilisha agizo. Utaelekezwa moja kwa moja kwenye WhatsApp ukiwa na ujumbe wa agizo lako ukiwa tayari kuandikwa!
                </p>
              </div>
            </div>

          </div>
        )}
      </div>

      <KangaBorder flip className="mt-16" />
    </div>
  );
};

export default CartPage;
