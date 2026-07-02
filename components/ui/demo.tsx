"use client";
import React from "react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";
import GradientBlobCard from "@/components/ui/gradient-bold-card";

export function DemoOne() {
  return <GradientBlobCard />;
}

const testimonials = [
  {
    text: "Chakula ni kitamu sana! Good Choice ndio mahali pekee Mbeya ambako Pilau Pambe ni halisi — ladha ya nyumbani kabisa. Sijawahi kukata tamaa nao!",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Amina Mwanza",
    role: "Regular Customer",
  },
  {
    text: "Their Kisinia platters are massive and perfect for the whole family. We ordered the mixed meat combo and everyone was completely satisfied!",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Adrian Yates",
    role: "Culinary Advisor",
  },
  {
    text: "They catered our corporate event of 200+ guests in Mbeya effortlessly. The food arrived hot, on time, and every single dish was exceptionally delicious!",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Fatuma Kombo",
    role: "Event Coordinator",
  },
  {
    text: "Best Biryani in town, hands down! The spices are perfectly balanced and the portions are incredibly generous. Good Choice never disappoints!",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    name: "John Temu",
    role: "Local Guide",
  },
  {
    text: "Huduma yao ya wateja ni ya mfano wa kuigwa. Kadi ya menu ina chaguo nyingi, na kila kitu tulichonunua kilikuwa kipya na kitamu sana.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Grace Shayo",
    role: "Dine-in Guest",
  },
  {
    text: "The absolute responsiveness of the team on WhatsApp makes ordering lunch so simple. Highly recommended for daily office deliveries.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
    name: "David Massawe",
    role: "Business Executive",
  },
  {
    text: "Kila nikiwa na pishi la sherehe au ndugu zikitembelea, agizo langu la kwanza ni Pilau Pambe la Good Choice. Ni safi na lina viungo vya asili.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Zuwena Juma",
    role: "Family Organizer",
  },
  {
    text: "A wonderful dining spot in Mbeya with high hygiene standard, great aesthetics, and incredibly fast service. Try their beef skewers and pilau!",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Michael Mwamba",
    role: "Mbeya Tour Guide",
  },
  {
    text: "Excellent experience each and every time. The staff is polite, and they genuinely care about food quality. The best restaurant choice in the region.",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&h=150&q=80",
    name: "Sana Sheikh",
    role: "Food Blogger",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

export const Testimonials = () => {
  return (
    <section className="bg-obs3/30 my-6 py-6 md:my-10 relative rounded-[24px] border border-obs3 overflow-hidden" id="testimonials-scroller-section">
      <div className="max-w-[1200px] mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-8"
        >
          <div className="flex justify-center mb-3">
            <div className="border border-ochre/30 bg-obs2/60 text-ochre font-sans text-[10px] font-bold uppercase tracking-[0.2em] py-1.5 px-4 rounded-full">
              Maoni ya Wateja
            </div>
          </div>

          <h2 className="font-serif text-[28px] sm:text-[36px] md:text-[42px] leading-tight text-cream mt-2">
            What our <span className="italic text-ochre font-normal">users say</span>
          </h2>
          <p className="font-sans text-[13px] text-cream/55 mt-3 max-w-[400px]">
            See what our customers have to say about our delicious dishes and dedicated services.
          </p>
        </motion.div>

        <div className="flex justify-center gap-6 mt-6 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[580px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={16} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={18} />
        </div>
      </div>
    </section>
  );
};

export default { Testimonials };
