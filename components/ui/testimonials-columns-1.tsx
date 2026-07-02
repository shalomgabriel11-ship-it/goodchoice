"use client";
import React from "react";
import { motion } from "motion/react";

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: {
    text: string;
    image: string;
    name: string;
    role: string;
  }[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, image, name, role }, i) => (
                <div 
                  className="p-8 rounded-3xl border border-obs3 bg-obs2 shadow-lg max-w-xs w-full hover:border-ochre/30 transition-all duration-300" 
                  key={i}
                  id={`testimonial-item-${name.replace(/\s+/g, '-').toLowerCase()}-${i}`}
                >
                  <div className="font-sans text-[13px] text-cream/75 leading-relaxed italic">"{text}"</div>
                  <div className="flex items-center gap-2 mt-5">
                    <img
                      width={40}
                      height={40}
                      src={image}
                      alt={name}
                      className="h-10 w-10 rounded-full border border-ochre/20 object-cover pointer-events-none"
                    />
                    <div className="flex flex-col">
                      <div className="font-serif text-[13px] font-bold text-cream tracking-tight leading-5">{name}</div>
                      <div className="font-sans text-[9px] text-ochre uppercase tracking-widest leading-5 font-bold">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};
