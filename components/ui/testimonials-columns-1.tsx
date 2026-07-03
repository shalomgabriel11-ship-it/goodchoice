"use client";
import React from "react";
import { motion } from "motion/react";

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: {
    text: string;
    screenshot: string;
    name: string;
    role: string;
    summary: string;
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
              {props.testimonials.map(({ text, screenshot, name, role, summary }, i) => (
                <div 
                  className="p-5 rounded-[20px] border border-obs3 bg-obs2 shadow-xl max-w-xs w-full hover:border-ochre/40 hover:bg-obs2/90 transition-all duration-300 flex flex-col gap-3.5" 
                  key={i}
                  id={`testimonial-item-${name.replace(/\s+/g, '-').toLowerCase()}-${i}`}
                >
                  {/* Reviewer Header */}
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded-full bg-obs3 border border-obs3 flex items-center justify-center font-bold text-[11px] text-ochre">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <div className="font-serif text-[12px] font-bold text-cream tracking-tight leading-tight truncate">
                        @{name}
                      </div>
                      <div className="font-sans text-[8px] text-ochre uppercase tracking-widest leading-none font-extrabold mt-0.5">
                        {role}
                      </div>
                    </div>
                  </div>

                  {/* Screenshot Image Frame - "well bunders" */}
                  <div className="overflow-hidden rounded-xl border border-obs3/80 bg-obs shadow-inner select-none transition-transform hover:scale-[1.02] duration-300">
                    <img
                      src={screenshot}
                      alt={`Review by ${name}`}
                      className="w-full h-auto object-contain rounded-lg max-h-[220px]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Comment transcription */}
                  <div className="font-sans text-[11px] text-cream/80 leading-relaxed italic border-t border-obs3/30 pt-2">
                    "{text}"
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
