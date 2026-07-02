import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { CustomIcon, IconUsers, IconClock, IconShield, IconPhone, IconWA } from "../components/Icons";
import { Footer } from "../components/Layout";

export const Catering: React.FC = () => {
  const { triggerOrder } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    guests: "",
    event: "",
    notes: ""
  });
  const [sent, setSent] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-[64px] pb-[80px] md:pb-0 min-h-screen bg-obs animate-[fadeIn_0.4s_ease-out]">
      {/* Immersive Header Banner */}
      <div className="relative bg-obs2 border-b border-obs3 py-16 md:py-28 px-4 md:px-12 text-center hero-pattern overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-ochre/5 to-transparent pointer-events-none" />
        <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-3">
          Huduma ya Matukio
        </span>
        <h1 className="font-serif text-[40px] md:text-[68px] font-light text-cream mb-4 leading-tight">
          Event <span className="italic text-ochre">Catering</span>
        </h1>
        <p className="font-sans text-[14px] text-cream/50 max-w-[520px] mx-auto leading-relaxed">
          We bring the Good Choice kitchen to your event — from intimate family lunches to grand weddings for 1,000+
          guests across the Mbeya region.
        </p>
        <div className="flex flex-wrap justify-center gap-6 mt-8 font-sans text-[11px] text-cream/40 uppercase tracking-widest">
          <span className="flex items-center gap-1.5">
            <IconUsers size={13} cl="text-ochre" /> 20–1,000+ Guests
          </span>
          <span className="flex items-center gap-1.5">
            <IconClock size={13} cl="text-ochre" /> 24hr Advance Notice
          </span>
          <span className="flex items-center gap-1.5">
            <IconShield size={13} cl="text-ochre" /> Halal Certified
          </span>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Booking Request Form */}
        <div>
          <h2 className="font-serif text-[28px] text-cream mb-6">Get a Free Quote</h2>
          {sent ? (
            <div className="text-center py-14 fade-up">
              <div className="mb-5">
                <CustomIcon symbol="🎉" size={48} cl="text-ochre" />
              </div>
              <h3 className="font-serif text-[26px] text-cream mb-2">Ombi Limepokelewa!</h3>
              <p className="font-sans text-[13px] text-cream/50 mb-2">Tutawasiliana nawe hivi karibuni.</p>
              <p className="font-sans text-[12px] text-cream/35 mb-8">
                Au piga simu moja kwa moja: <span className="text-ochre font-bold">0714 747 693</span>
              </p>
              <StatefulButton
                onClick={triggerOrder}
                loadingText="Inafungua..."
                successText="Tayari!"
                className="inline-flex items-center justify-center gap-2 h-[46px] px-6 bg-[#25d366] hover:bg-[#22c35e] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider select-none shrink-0"
              >
                <IconWA size={16} />
                Chat on WhatsApp
              </StatefulButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                    Jina lako *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Jina kamili"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                    Simu *
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="07XX XXX XXX"
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                  Barua Pepe
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="email@example.com"
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                    Tarehe ya Tukio *
                  </label>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={update("date")}
                    className="input-field"
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                    Idadi ya Wageni *
                  </label>
                  <select required value={form.guests} onChange={update("guests")} className="input-field appearance-none">
                    <option value="">Chagua...</option>
                    <option>20 – 50</option>
                    <option>50 – 100</option>
                    <option>100 – 200</option>
                    <option>200 – 500</option>
                    <option>500 – 1,000</option>
                    <option>1,000+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                  Aina ya Tukio *
                </label>
                <select required value={form.event} onChange={update("event")} className="input-field appearance-none">
                  <option value="">Chagua aina ya tukio...</option>
                  <option>Harusi / Wedding</option>
                  <option>Mazishi</option>
                  <option>Birthday / Sherehe</option>
                  <option>Mkutano wa Biashara</option>
                  <option>Ramadan / Iftari</option>
                  <option>Tukio la Jumuiya</option>
                  <option>Nyingine</option>
                </select>
              </div>
              <div>
                <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                  Maelezo Zaidi
                </label>
                <textarea
                  value={form.notes}
                  onChange={update("notes")}
                  rows={4}
                  placeholder="Mahali pa tukio, muda, chakula unachotaka, au maswali yoyote..."
                  className="input-field resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  className="h-[48px] bg-ochre text-obs rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-ochre2 transition-colors cursor-pointer"
                >
                  Submit Request
                </button>
                <StatefulButton
                  type="button"
                  onClick={triggerOrder}
                  loadingText="Inafungua..."
                  successText="Tayari!"
                  className="flex items-center justify-center gap-2 h-[48px] bg-[#25d366] hover:bg-[#22c35e] text-white rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider select-none shrink-0"
                >
                  <IconWA size={14} />
                  WhatsApp
                </StatefulButton>
              </div>
            </form>
          )}
        </div>

        {/* Catering visual details list */}
        <div className="space-y-5">
          <div className="bg-obs2 border border-obs3 rounded-[16px] p-6 shadow-lg">
            <div className="font-sans text-[10px] text-terra uppercase tracking-widest font-bold mb-5">
              Catering Packages
            </div>
            {[
              {
                ic: "🫕",
                t: "Standard Package",
                d: "Pilau, nyama, kachumbari, garden salad, juices",
                p: "From TZS 8,000/person",
                min: "Min. 20 pax"
              },
              {
                ic: "🎉",
                t: "Premium Package",
                d: "Biryani ya nyama, nyama choma, fresh salads, local desserts, juices",
                p: "From TZS 15,000/person",
                min: "Min. 50 pax"
              },
              {
                ic: "👑",
                t: "Grand Package",
                d: "Full luxury buffet — multiple choices, grand platters, soft drinks, full service staff",
                p: "TZS 25,000+/person",
                min: "Min. 100 pax"
              },
              {
                ic: "🌙",
                t: "Ramadan Iftari",
                d: "Special Ftari platter, organic dates, active juices, and rich main course selections",
                p: "From TZS 10,000/person",
                min: "Min. 30 pax"
              }
            ].map((e, i) => (
              <div key={i} className="flex gap-4 py-4 border-b border-obs3 last:border-0">
                <div className="shrink-0 animate-[pulse-ring_3s_infinite_alternate]">
                  <CustomIcon symbol={e.ic} size={28} cl="text-ochre" />
                </div>
                <div>
                  <div className="font-sans text-[13px] font-bold text-cream mb-0.5">{e.t}</div>
                  <div className="font-sans text-[12px] text-cream/50 leading-relaxed mb-1">{e.d}</div>
                  <div className="flex gap-3">
                    <span className="font-sans text-[11px] text-ochre font-semibold">{e.p}</span>
                    <span className="font-sans text-[10px] text-cream/30">· {e.min}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-obs2 border border-obs3 rounded-[16px] p-6 shadow-lg">
            <div className="font-sans text-[10px] text-terra uppercase tracking-widest font-bold mb-4">How It Works</div>
            <div className="space-y-3">
              {[
                ["Contact us", "Call 0714 747 693 or WhatsApp with your event details"],
                ["We confirm", "We confirm availability and send a structured quote within 2 hours"],
                ["You pay deposit", "50% deposit to secure the date on our reservation calendar"],
                ["We deliver", "Fresh, delicious food arrives at your venue on time, guaranteed"]
              ].map(([t, d], i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-ochre text-obs flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-sans text-[12px] font-bold text-cream">{t}</div>
                    <div className="font-sans text-[11px] text-cream/45 leading-relaxed">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-obs2 border border-obs3 rounded-[16px] p-5">
            <div className="font-sans text-[10px] text-terra uppercase tracking-widest font-bold mb-4">
              Contact Directly
            </div>
            <div className="space-y-3">
              <a
                href="tel:0714747693"
                className="flex items-center gap-3 font-sans text-[13px] text-cream hover:text-ochre transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-obs border border-obs3 flex items-center justify-center">
                  <IconPhone size={14} cl="text-ochre" />
                </div>
                0714 747 693
              </a>
              <StatefulButton
                onClick={triggerOrder}
                loadingText="Inafungua..."
                successText="Tayari!"
                variant="ghost"
                className="flex items-center gap-3 font-sans text-[13px] text-[#25d366] text-left w-full cursor-pointer hover:bg-transparent h-auto p-0 justify-start"
              >
                <div className="w-8 h-8 rounded-full bg-[#25d366]/10 border border-[#25d366]/20 flex items-center justify-center shrink-0">
                  <IconWA size={14} cl="text-[#25d366]" />
                </div>
                WhatsApp Us
              </StatefulButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Catering;
