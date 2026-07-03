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
    name: "sakinalyoka_",
    role: "Instagram Review",
    screenshot: "https://lh3.googleusercontent.com/d/1bU4CZ-ztDfQjrwXHEEC8kLrxgjAhQyW0",
    text: "Hamna kubahatisha kabisa! Kila siku pishi lao lipo katika ubora wa hali ya juu na huduma safi.",
    summary: "Anasifu huduma yao akisema huwa hawabahatishi kabisa (kazi yao au chakula chao ni cha uhakika siku zote)."
  },
  {
    name: "janelimwata",
    role: "Instagram Review",
    screenshot: "https://lh3.googleusercontent.com/d/1efFm2FnVmpTkN-Upuz5PVTG02IuBDWG_",
    text: "Chakula kitamu sana (10/10) na pilipili yao imetulia kabisa! Tumeridhika sana.",
    summary: "Mteja amesifu sana chakula kutoka Good Choice na kukipa alama ya 10/10, akisema kuwa pilipili iliwaridhisha sana."
  },
  {
    name: "kipingu.azi",
    role: "Instagram Review",
    screenshot: "https://lh3.googleusercontent.com/d/1zSRpQizD5Ty-K2cWSFJzHFnvDcfpEzkh",
    text: "Chakula cha Good Choice ni cha kiwango cha juu sana. Hakika ni chaguo sahihi!",
    summary: "Anasifu chakula cha Good Choice kuwa cha kiwango cha juu sana."
  },
  {
    name: "sakinalyoka_",
    role: "Mteja Aliyethibitishwa",
    screenshot: "https://lh3.googleusercontent.com/d/1BU9D_KMzzZdDl76W7ZzRCWCan9PCBYIL",
    text: "Hawabahatishi hata siku moja! Ubora na ladha ya chakula vipo vile vile kila wakati.",
    summary: "Anasifu kuwa Good Choice Restaurant huwa hawabahatishi kabisa katika huduma au chakula chao, wakionyesha ubora wa hali ya juu kila wakati."
  },
  {
    name: "nasra_house_of_fashion_backup",
    role: "Instagram Comment",
    screenshot: "https://lh3.googleusercontent.com/d/1f2l7UGkK9XQoSPKx1HN__vy4VFqgT7L6",
    text: "Hongereni sana kwa kazi nzuri na kufanya vizuri kila siku. Mko vizuri!",
    summary: "Amewapongeza sana kwa kazi nzuri na kufanya vizuri sana."
  },
  {
    name: "sr_collections_tz",
    role: "Instagram Review",
    screenshot: "https://lh3.googleusercontent.com/d/1MXSPXmUy779pLjEZIo_Wi_ykgF2Yc9oK",
    text: "Chakula kitamu sana na chenye ladha ya kipekee ya Mbeya. Safi mno!",
    summary: "Anasifu chakula cha Good Choice Restaurant kuwa ni kitamu sana na chenye ladha nzuri."
  }
];

const firstColumn = [testimonials[0], testimonials[1]];
const secondColumn = [testimonials[2], testimonials[3]];
const thirdColumn = [testimonials[4], testimonials[5]];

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
