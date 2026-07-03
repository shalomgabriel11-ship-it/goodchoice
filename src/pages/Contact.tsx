import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import { CustomIcon, IconWA, IconPhone, IconMapPin, IconClock } from "../components/Icons";

export const Contact: React.FC = () => {
  const { triggerOrder } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: ""
  });
  const [sent, setSent] = useState(false);

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-[64px] pb-[80px] md:pb-0 min-h-screen bg-obs animate-[fadeIn_0.4s_ease-out]">
      <div className="bg-obs4 border-b border-obs3 py-14 md:py-20 px-4 md:px-12 text-center hero-pattern relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-teal/5 to-transparent pointer-events-none" />
        <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-3">
          Wasiliana Nasi
        </span>
        <h1 className="font-serif text-[38px] md:text-[60px] font-light text-cream mb-3">
          Get in <span className="italic text-ochre">Touch</span>
        </h1>
        <p className="font-sans text-[13px] text-cream/50 max-w-[400px] mx-auto">
          Order food, book catering, or just say hi. We are always responsive and happy to hear from you.
        </p>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Quick Contacts details */}
        <div>
          <h2 className="font-serif text-[26px] text-cream mb-6">Quick Contact</h2>
          <div className="space-y-4 mb-8">
            <StatefulButton
              onClick={triggerOrder}
              loadingText="Inafungua..."
              successText="Tayari!"
              variant="ghost"
              className="flex items-center gap-4 bg-[#25d366]/10 border border-[#25d366]/30 rounded-[14px] p-5 hover:bg-[#25d366]/15 transition-all group w-full text-left cursor-pointer h-auto justify-start select-none"
            >
              <div className="w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center text-white shrink-0">
                <IconWA size={20} />
              </div>
              <div className="flex-1">
                <div className="font-sans font-bold text-[13px] text-cream group-hover:text-[#25d366] transition-colors">
                  Order on WhatsApp
                </div>
                <div className="font-sans text-[11px] text-cream/50 mt-0.5">Fastest way — click to open WhatsApp</div>
              </div>
              <div className="text-cream/30 group-hover:text-[#25d366] transition-colors shrink-0">→</div>
            </StatefulButton>
            
            <a
              href="tel:0714747693"
              className="flex items-center gap-4 bg-obs2 border border-obs3 rounded-[14px] p-5 hover:border-ochre/40 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full bg-ochre/15 border border-ochre/20 flex items-center justify-center shrink-0">
                <IconPhone size={20} cl="text-ochre" />
              </div>
              <div className="flex-1">
                <div className="font-sans font-bold text-[13px] text-cream">Call Us Directly</div>
                <div className="font-sans text-[14px] text-ochre font-semibold mt-0.5">0714 747 693</div>
              </div>
            </a>
            
            <div className="flex items-start gap-4 bg-obs2 border border-obs3 rounded-[14px] p-5">
              <div className="w-12 h-12 rounded-full bg-obs border border-obs3 flex items-center justify-center shrink-0">
                <IconMapPin size={20} cl="text-ochre" />
              </div>
              <div>
                <div className="font-sans font-bold text-[13px] text-cream mb-0.5">Our Location</div>
                <div className="font-sans text-[12px] text-cream/55 leading-relaxed">
                  Mbeya Mjini, karibu na Mahakama Kuu (High Court), Mbeya, Tanzania
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-obs2 border border-obs3 rounded-[14px] p-5">
              <div className="w-12 h-12 rounded-full bg-obs border border-obs3 flex items-center justify-center shrink-0">
                <IconClock size={20} cl="text-ochre" />
              </div>
              <div>
                <div className="font-sans font-bold text-[13px] text-cream mb-0.5">Opening Hours</div>
                <div className="font-sans text-[12px] text-cream/55">Monday – Sunday · 7:00 AM – 10:00 PM</div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="w-1.5 h-1.5 bg-teal rounded-full animate-pulse" />
                  <span className="font-sans text-[11px] text-teal font-semibold">Open Now</span>
                </div>
              </div>
            </div>
          </div>

          {/* Location minimap iframe */}
          <div className="h-[180px] rounded-[14px] bg-[#080d0b] relative overflow-hidden border border-obs3">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.679034763085!2d33.4581995!3d-8.9094014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19009f91cb65105d%3A0x53a8a20c7a342d04!2sGood%20Choice%20Restaurant!5e0!3m2!1sen!2stz!4v1700000000000!5m2!1sen!2stz"
              className="absolute inset-0 w-full h-full border-0"
              style={{ filter: "grayscale(10%) contrast(1.05)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Good Choice Location details map"
            />
          </div>
        </div>

        {/* Message form section */}
        <div>
          <h2 className="font-serif text-[26px] text-cream mb-6">Send a Message</h2>
          {sent ? (
            <div className="text-center py-14 fade-up">
              <div className="mb-4">
                <CustomIcon symbol="📩" size={48} cl="text-ochre" />
              </div>
              <h3 className="font-serif text-[24px] text-cream mb-2">Ujumbe Umepokelewa!</h3>
              <p className="font-sans text-[13px] text-cream/50 mb-6 font-light">
                Asante kwa ujumbe wako. Tutaufanyia kazi na kukujibu haraka iwezekanavyo.
              </p>
              <StatefulButton
                onClick={triggerOrder}
                loadingText="Inafungua..."
                successText="Tayari!"
                className="inline-flex items-center justify-center gap-2 h-[46px] px-6 bg-[#25d366] hover:bg-[#22c35e] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider select-none shrink-0"
              >
                <IconWA size={16} />
                Chat Now on WhatsApp
              </StatefulButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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
                  Namba ya Simu *
                </label>
                <input
                  required
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="07XX XXX XXX"
                  className="input-field"
                />
              </div>
              <div>
                <label className="font-sans text-[10px] text-cream/50 uppercase tracking-widest block mb-2">
                  Ujumbe *
                </label>
                <textarea
                  required
                  value={form.message}
                  onChange={update("message")}
                  rows={5}
                  placeholder="Andika ujumbe wako hapa — order, catering, au swali lolote..."
                  className="input-field resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="submit"
                  className="h-[48px] bg-ochre text-obs rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider hover:bg-ochre2 transition-colors cursor-pointer"
                >
                  Send Message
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
              <p className="font-sans text-[11px] text-cream/30 text-center">
                Or call us directly at:{" "}
                <a href="tel:0714747693" className="text-ochre">
                  0714 747 693
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
export default Contact;
