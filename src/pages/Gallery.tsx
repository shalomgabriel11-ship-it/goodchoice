import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { GALLERY_POSTS } from "../data";
import { GalleryPost } from "../types";
import { CustomIcon, IconInstagram, IconStar } from "../components/Icons";
import { FloatingVideoPlayer } from "../components/FloatingVideoPlayer";

interface TabItem {
  id: "all" | "weddings" | "corporate" | "ramadan" | "family";
  label: string;
  emoji: string;
  description: string;
}

const TABS: TabItem[] = [
  { id: "all", label: "Zote / All", emoji: "📸", description: "Matukio yote na picha za vyakula vyetu" },
  { id: "weddings", label: "Harusi / Weddings", emoji: "🎉", description: "Catering ya harusi na sherehe kubwa za kifahari" },
  { id: "corporate", label: "Corporate / Ofisi", emoji: "🏢", description: "Mikutano, semina, na buffet maalum kwa makampuni" },
  { id: "ramadan", label: "Iftari / Ramadan", emoji: "🕌", description: "Iftari ya jamii, tende, sambusa na milo ya kiroho" },
  { id: "family", label: "Kifamilia / Family", emoji: "👨‍👩‍👧‍👦", description: "Mikusanyiko, sherehe za nyumbani na Visinia vya upendo" }
];

export const Gallery: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  // Load and save local gallery posts
  const [posts, setPosts] = useState<GalleryPost[]>(() => {
    const saved = localStorage.getItem("GC_GALLERY_POSTS");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return GALLERY_POSTS;
      }
    }
    return GALLERY_POSTS;
  });

  const activeTab = (searchParams.get("category") as TabItem["id"]) || "all";

  const handleTabChange = (tabId: TabItem["id"]) => {
    setSearchParams({ category: tabId });
  };

  const filteredPosts = posts.filter((post) => {
    if (activeTab === "all") return true;
    return post.category === activeTab;
  });

  // State for upload form
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [caption, setCaption] = useState("");
  const [category, setCategory] = useState<"weddings" | "corporate" | "ramadan" | "family">("weddings");
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [mediaUrl, setMediaUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [emoji, setEmoji] = useState("📸");
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<{ text: string; error: boolean } | null>(null);

  // Handle local file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMsg(null);

    const reader = new FileReader();
    reader.onloadend = () => {
      const resultStr = reader.result as string;
      if (mediaType === "image") {
        setMediaUrl(resultStr);
      } else {
        setVideoUrl(resultStr);
        setMediaUrl("https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80");
      }
      setUploading(false);
      setMsg({ text: "Faili limepakiwa vizuri! / File loaded successfully!", error: false });
    };
    reader.onerror = () => {
      setUploading(false);
      setMsg({ text: "Imeshindwa kusoma faili.", error: true });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!caption.trim()) {
      setMsg({ text: "Tafadhali weka maelezo ya picha/video.", error: true });
      return;
    }

    const defaultCover = mediaType === "image" 
      ? "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
      : "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80";

    const newPost: GalleryPost = {
      emoji: emoji || (category === "weddings" ? "🎉" : category === "corporate" ? "🏢" : category === "ramadan" ? "🕌" : "👨‍👩‍👧‍👦"),
      caption: caption,
      likes: Math.floor(Math.random() * 50) + 1,
      category: category,
      mediaType: mediaType,
      mediaUrl: mediaUrl || defaultCover,
      videoUrl: mediaType === "video" ? (videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-fresh-vegetable-salad-41712-large.mp4") : undefined
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem("GC_GALLERY_POSTS", JSON.stringify(updatedPosts));

    // Reset Form
    setCaption("");
    setMediaUrl("");
    setVideoUrl("");
    setMsg({ text: "Hongera! Picha/Video imepakiwa na kuongezwa kwenye gallery!", error: false });
    setTimeout(() => {
      setShowUploadForm(false);
      setMsg(null);
    }, 2000);
  };

  return (
    <div className="pt-[64px] pb-[80px] md:pb-0 min-h-screen bg-obs animate-[fadeIn_0.4s_ease-out]">
      {/* Immersive Header */}
      <div className="bg-obs4 border-b border-obs3 py-14 md:py-20 px-4 md:px-12 text-center hero-pattern text-cream relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-ochre/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-terra/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[800px] mx-auto">
          <span className="font-sans text-terra text-[11px] font-extrabold tracking-[0.25em] uppercase block mb-3">
            @goodchoicerestaurant4
          </span>
          <h1 className="font-serif text-[38px] md:text-[64px] font-light text-cream mb-4">
            Our Food <span className="italic text-ochre font-normal">Gallery</span>
          </h1>
          <p className="font-sans text-[14px] text-cream/60 max-w-[480px] mx-auto leading-relaxed">
            Tazama kumbukumbu za matukio yetu na picha za vyakula vya kuvutia. We cook with passion, love, and authentic Tanzanian touch.
          </p>
          <div className="flex justify-center gap-3 mt-6">
            <a
              href="https://www.instagram.com/goodchoicerestaurant4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-ochre to-ochre2 hover:from-ochre2 hover:to-ochre text-obs font-sans text-[11px] font-bold uppercase tracking-wider rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <IconInstagram size={14} /> Instagram Feed
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-12 py-10">
        {/* Event / Category Tabs */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-obs3 pb-4 mb-6 gap-4">
            <div>
              <h2 className="font-serif text-[22px] text-cream font-medium">Chagua Kitengo cha Matukio</h2>
              <p className="text-[12px] text-cream/40 font-sans mt-0.5">Filter by event type to see custom setups, videos and photos</p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-auto">
              <button
                onClick={() => setShowUploadForm(!showUploadForm)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-ochre to-ochre2 hover:from-ochre2 hover:to-ochre text-obs font-sans text-[11px] font-bold uppercase tracking-wider rounded-full shadow transition-all cursor-pointer active:scale-95"
              >
                <span>{showUploadForm ? "Funga Fomu ❌" : "Ongeza Picha/Video 📸"}</span>
              </button>
              <span className="font-sans text-[11px] text-ochre bg-ochre/15 px-3 py-1.5 rounded-full font-bold">
                {filteredPosts.length} Items
              </span>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3 -mx-4 px-4 md:mx-0 md:px-0">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 shrink-0 px-5 py-3 rounded-full font-sans text-[12px] font-bold transition-all duration-200 uppercase tracking-wider ${
                    isActive
                      ? "bg-ochre text-obs shadow-lg shadow-ochre/10 transform scale-[1.02]"
                      : "bg-obs2 border border-obs3 text-cream/70 hover:text-cream hover:border-cream/20"
                  }`}
                >
                  <span>{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Current Tab Description Card */}
          <div className="mt-4 bg-obs2/60 border border-obs3 rounded-[16px] p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-ochre/10 flex items-center justify-center text-lg">
              {TABS.find(t => t.id === activeTab)?.emoji}
            </div>
            <div>
              <h4 className="font-sans text-[11px] font-extrabold text-ochre uppercase tracking-wider">
                {TABS.find(t => t.id === activeTab)?.label} Focus
              </h4>
              <p className="font-sans text-[12px] text-cream/60 mt-0.5">
                {TABS.find(t => t.id === activeTab)?.description}
              </p>
            </div>
          </div>

          {/* Collapse/Expand Upload Form Container */}
          {showUploadForm && (
            <div className="mt-6 bg-obs2 border border-obs3 rounded-[20px] p-6 shadow-2xl animate-[fadeIn_0.3s_ease-out]">
              <div className="border-b border-obs3 pb-3 mb-5">
                <h3 className="font-serif text-[18px] text-cream font-bold">Pakia Picha au Video Mpya</h3>
                <p className="text-[11px] text-cream/40 font-sans">Weka kumbukumbu za matukio yetu ya catering ili wateja wengine wajionee</p>
              </div>

              {msg && (
                <div className={`p-3.5 mb-5 rounded-btn font-sans text-[12px] font-bold ${msg.error ? "bg-red-900/40 text-red-300 border border-red-500/30" : "bg-emerald-900/40 text-emerald-300 border border-emerald-500/30"}`}>
                  {msg.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Category select */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/60 mb-1.5">Tukio / Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as any)}
                      className="w-full bg-obs3 border border-obs3 rounded-btn p-3 text-[12px] text-cream focus:border-ochre outline-none"
                    >
                      <option value="weddings">Harusi / Weddings 🎉</option>
                      <option value="corporate">Corporate / Ofisi 🏢</option>
                      <option value="ramadan">Iftari / Ramadan 🕌</option>
                      <option value="family">Kifamilia / Family 👨‍👩‍👧‍👦</option>
                    </select>
                  </div>

                  {/* Media Type select */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/60 mb-1.5">Aina ya Faili / Media Type</label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setMediaType("image")}
                        className={`flex-1 py-2.5 rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider transition-all border ${
                          mediaType === "image" ? "bg-ochre text-obs border-ochre" : "bg-obs3 text-cream/60 border-obs3"
                        }`}
                      >
                        Picha / Image 🖼️
                      </button>
                      <button
                        type="button"
                        onClick={() => setMediaType("video")}
                        className={`flex-1 py-2.5 rounded-btn font-sans text-[11px] font-bold uppercase tracking-wider transition-all border ${
                          mediaType === "video" ? "bg-ochre text-obs border-ochre" : "bg-obs3 text-cream/60 border-obs3"
                        }`}
                      >
                        Video 🎥
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Local File Upload */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/60 mb-1.5">
                      Pakia kutoka Simu/PC / Local Upload
                    </label>
                    <div className="relative border-2 border-dashed border-obs3 rounded-btn p-4 hover:border-ochre/40 transition-colors bg-obs3/30 flex flex-col items-center justify-center cursor-pointer">
                      <input
                        type="file"
                        accept={mediaType === "image" ? "image/*" : "video/*"}
                        onChange={handleFileChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        disabled={uploading}
                      />
                      <span className="text-2xl mb-1">{mediaType === "image" ? "🖼️" : "🎥"}</span>
                      <span className="text-[11px] text-cream/60 font-sans font-bold">
                        {uploading ? "Inapakia faili..." : "Gusa au drag faili hapa"}
                      </span>
                    </div>
                  </div>

                  {/* Emoji & Cover Url helper */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/60 mb-1">Emoji Icon</label>
                      <input
                        type="text"
                        maxLength={2}
                        value={emoji}
                        onChange={(e) => setEmoji(e.target.value)}
                        placeholder="Mst: 🎉, 👰, 🕌, 🥘"
                        className="w-full bg-obs3 border border-obs3 rounded-btn p-3 text-[12px] text-cream focus:border-ochre outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/60 mb-1">
                        {mediaType === "image" ? "Image URL (Hiari / Optional)" : "Video URL (Hiari / Optional)"}
                      </label>
                      <input
                        type="url"
                        value={mediaType === "image" ? mediaUrl : videoUrl}
                        onChange={(e) => mediaType === "image" ? setMediaUrl(e.target.value) : setVideoUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full bg-obs3 border border-obs3 rounded-btn p-3 text-[12px] text-cream focus:border-ochre outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Caption / description */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-cream/60 mb-1.5">Maelezo / Caption (Swahili / English)</label>
                  <textarea
                    rows={3}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Mst: Sherehe ya harusi ya jana ilivyokuwa nzuri sana! Wageni walipenda Biriani yetu ya foil..."
                    className="w-full bg-obs3 border border-obs3 rounded-btn p-3 text-[12px] text-cream focus:border-ochre outline-none"
                  />
                </div>

                {/* Preview if uploaded */}
                {(mediaUrl || videoUrl) && (
                  <div className="p-3 bg-obs3 border border-obs3 rounded-btn flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-obs3">
                      <img src={mediaUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=120&q=80"} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="text-[10px] text-ochre font-bold uppercase block">Hakiki / Preview</span>
                      <span className="text-[11px] text-cream/60 font-sans line-clamp-1">{caption || "Bado hujaandika maelezo..."}</span>
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="px-5 py-2.5 bg-obs3 hover:bg-obs3/80 text-cream/80 font-sans text-[11px] font-bold uppercase tracking-wider rounded-btn transition-colors"
                  >
                    Ghairi / Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="px-6 py-2.5 bg-[#dc2626] hover:bg-red-700 text-cream font-sans text-[11px] font-bold uppercase tracking-wider rounded-btn transition-colors shadow-md disabled:opacity-50"
                  >
                    Pakia Sasa
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Visual Media Grid (Images and Videos) */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-obs2 border border-obs3 rounded-[24px]">
            <div className="text-4xl mb-3">🍽️</div>
            <h3 className="font-serif text-[18px] text-cream">Hakuna Picha Bado</h3>
            <p className="text-[12px] text-cream/40 font-sans max-w-[280px] mx-auto mt-1">
              Tunasasisha nyumba ya sanaa kila siku. Tafadhali rudi baadaye kuona matukio mapya!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
            {filteredPosts.map((post, i) => {
              const isVideo = post.mediaType === "video";
              return (
                <div
                  key={i}
                  onClick={() => {
                    if (isVideo && post.videoUrl) {
                      setActiveVideo(post.videoUrl);
                    }
                  }}
                  className="group relative bg-obs2 border border-obs3 rounded-[20px] overflow-hidden cursor-pointer hover:border-ochre/50 transition-all duration-350 hover:-translate-y-1.5 hover:shadow-2xl flex flex-col justify-between h-full"
                >
                  {/* Media Cover Container */}
                  <div className="h-[210px] md:h-[240px] relative overflow-hidden bg-obs3 flex items-center justify-center">
                    {post.mediaUrl ? (
                      <img
                        src={post.mediaUrl}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        alt={post.caption}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="food-gradient w-full h-full flex items-center justify-center">
                        <span className="group-hover:scale-110 transition-transform duration-300">
                          <CustomIcon symbol={post.emoji} size={64} cl="text-ochre2" />
                        </span>
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-obs via-transparent to-transparent opacity-60 z-10" />

                    {/* Floating Emoji Tag */}
                    <span className="absolute top-4 left-4 z-20 bg-obs/80 backdrop-blur-md border border-obs3 w-9 h-9 rounded-full flex items-center justify-center shadow-lg">
                      {post.emoji}
                    </span>

                    {/* Video Indicator Button overlay */}
                    {isVideo && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
                        <div className="w-14 h-14 rounded-full bg-ochre text-obs flex items-center justify-center shadow-[0_0_25px_rgba(193,39,45,0.4)] group-hover:scale-110 transition-transform duration-300">
                          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current ml-0.5" stroke="none">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        <span className="absolute bottom-3 right-3 bg-red-600 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 animate-pulse">
                          <span className="w-1.5 h-1.5 bg-white rounded-full" /> Video
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Caption & Metadata Footer */}
                  <div className="p-5 flex-1 flex flex-col justify-between bg-obs2">
                    <p className="font-sans text-[13px] text-cream/80 leading-relaxed line-clamp-3 mb-4">
                      {post.caption}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-obs3/60 w-full mt-auto">
                      <div className="flex items-center gap-1.5 font-sans text-[11px] text-cream/40 font-bold">
                        <IconStar size={13} cl="text-ochre2" />
                        {post.likes} likes
                      </div>
                      
                      {isVideo ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (post.videoUrl) setActiveVideo(post.videoUrl);
                          }}
                          className="font-sans text-[11px] text-ochre font-bold uppercase tracking-wider hover:text-ochre2 transition-colors flex items-center gap-1"
                        >
                          Cheza Video 🎥
                        </button>
                      ) : (
                        <a
                          href="https://www.instagram.com/goodchoicerestaurant4"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="font-sans text-[11px] text-ochre/60 font-bold uppercase tracking-wider hover:text-ochre transition-colors flex items-center gap-1"
                        >
                          Tazama Picha 🔗
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Action Call to Follow */}
        <div className="bg-obs2 border border-obs3 rounded-[24px] p-8 md:p-14 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-ochre/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-terra/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-[500px] mx-auto">
            <div className="mb-5 flex justify-center">
              <CustomIcon symbol="📸" size={56} cl="text-ochre" />
            </div>
            <h2 className="font-serif text-[28px] md:text-[34px] text-cream mb-4">Wasiliana Nasi Kwa Catering</h2>
            <p className="font-sans text-[14px] text-cream/60 leading-relaxed mb-8">
              Una tukio hivi karibuni? Tunatoa huduma ya catering ya chakula kitamu na vinywaji baridi kwa sherehe zote. Bofya hapa chini ili kupata quotation ya haraka ya bei yetu na ofa!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href="https://wa.me/message/OXKTOKYS2L7NC1?text=Habari!%20Nataka%20kufanya%20booking%20ya%20catering%20kwa%20ajili%20ya%20tukio%20langu."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-[48px] px-6 bg-[#25d366] hover:bg-[#20ba59] text-white rounded-full font-sans text-[12px] font-bold uppercase tracking-wider transition-colors shadow-lg shadow-[#25d366]/10"
              >
                Booking kwa WhatsApp
              </a>
              <a
                href="/catering"
                className="inline-flex items-center justify-center h-[48px] px-6 border border-obs3 hover:border-ochre hover:text-ochre text-cream rounded-full font-sans text-[12px] font-bold uppercase tracking-wider transition-all"
              >
                Fomu ya Catering
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Interactive Video Player Popup */}
      {activeVideo && (
        <FloatingVideoPlayer src={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </div>
  );
};

export default Gallery;
