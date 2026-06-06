import React from "react";
import { GALLERY_POSTS } from "../data";
import { CustomIcon, IconInstagram, IconStar } from "../components/Icons";

export const Gallery: React.FC = () => {
  return (
    <div className="pt-[64px] pb-[80px] md:pb-0 min-h-screen bg-obs animate-[fadeIn_0.4s_ease-out]">
      {/* Immersive Header */}
      <div className="bg-obs2 border-b border-obs3 py-14 md:py-20 px-4 md:px-12 text-center hero-pattern text-cream">
        <span className="font-sans text-terra text-[11px] font-bold tracking-[0.2em] uppercase block mb-3">
          @goodchoicerestaurant4
        </span>
        <h1 className="font-serif text-[36px] md:text-[60px] font-light text-cream mb-3">
          Food <span className="italic text-ochre">Gallery</span>
        </h1>
        <p className="font-sans text-[13px] text-cream/50 max-w-[420px] mx-auto">
          Fresh from our kitchen every day. Follow us on Instagram for daily mouth-watering updates.
        </p>
        <a
          href="https://www.instagram.com/goodchoicerestaurant4"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 border border-obs3 rounded-pill font-sans text-[11px] text-cream/60 hover:border-ochre hover:text-ochre transition-colors"
        >
          <IconInstagram size={14} /> Follow @goodchoicerestaurant4
        </a>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-12 py-12">
        {/* Instagram community stats */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          {[
            { value: "2,587", label: "Followers" },
            { value: "850+", label: "Posts" },
            { value: "4.8★", label: "Rating" }
          ].map((s) => (
            <div key={s.label} className="bg-obs2 border border-obs3 rounded-[14px] p-5 text-center">
              <div className="font-serif text-[28px] text-ochre">{s.value}</div>
              <div className="font-sans text-[10px] text-cream/40 uppercase tracking-widest mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Visual Reels grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {GALLERY_POSTS.map((post, i) => (
            <div
              key={i}
              className="group relative bg-obs2 border border-obs3 rounded-[16px] overflow-hidden cursor-pointer hover:border-ochre/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-[180px] md:h-[220px] food-gradient flex items-center justify-center">
                <span className="group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                  <CustomIcon symbol={post.emoji} size={56} cl="text-ochre2" />
                </span>
              </div>
              <div className="p-4">
                <p className="font-sans text-[12px] text-cream/70 leading-relaxed line-clamp-2 mb-3">
                  {post.caption}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 font-sans text-[11px] text-cream/40">
                    <IconStar size={12} cl="text-ochre2" />
                    {post.likes} likes
                  </div>
                  <a
                    href="https://www.instagram.com/goodchoicerestaurant4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[10px] text-ochre uppercase tracking-wider hover:text-ochre2 transition-colors"
                  >
                    View →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Call to Follow */}
        <div className="bg-obs2 border border-obs3 rounded-[20px] p-8 md:p-12 text-center">
          <div className="mb-5 flex justify-center">
            <CustomIcon symbol="📸" size={48} cl="text-ochre" />
          </div>
          <h2 className="font-serif text-[28px] text-cream mb-3">See Our Daily Food</h2>
          <p className="font-sans text-[13px] text-cream/50 max-w-[380px] mx-auto mb-6">
            We post fresh food pictures and behind-the-scenes videos every day on our official Instagram account. Follow
            us to stay hungry!
          </p>
          <a
            href="https://www.instagram.com/goodchoicerestaurant4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-[48px] px-6 bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white rounded-btn font-sans text-[12px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity"
          >
            <IconInstagram size={16} /> Follow on Instagram
          </a>
        </div>
      </div>
    </div>
  );
};
export default Gallery;
