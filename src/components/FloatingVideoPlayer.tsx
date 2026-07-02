import React, { useState, useEffect, useRef } from "react";

interface FloatingVideoPlayerProps {
  src: string;
  onClose: () => void;
}

export const FloatingVideoPlayer: React.FC<FloatingVideoPlayerProps> = ({ src, onClose }) => {
  const [isPip, setIsPip] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [currentSrc, setCurrentSrc] = useState(src);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const dragRef = useRef({ isDragging: false, startX: 0, startY: 0, initialX: 0, initialY: 0 });
  const hoverTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  useEffect(() => {
    return () => {
      if (currentSrc.startsWith("blob:")) {
        URL.revokeObjectURL(currentSrc);
      }
    };
  }, [currentSrc]);

  const handleVideoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (currentSrc.startsWith("blob:")) {
        URL.revokeObjectURL(currentSrc);
      }
      const newSrc = URL.createObjectURL(file);
      setCurrentSrc(newSrc);
      setIsPlaying(true);
      if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(() => {});
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (currentSrc.includes("instagram.com")) {
        setIsPip(false);
        return;
      }
      setIsPip(window.scrollY > 250);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentSrc]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPip || (e.target as HTMLElement).closest(".no-drag")) return;
    (e.target as HTMLDivElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      isDragging: true,
      startX: e.clientX,
      startY: e.clientY,
      initialX: dragPos.x,
      initialY: dragPos.y
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setDragPos({ x: dragRef.current.initialX + dx, y: dragRef.current.initialY + dy });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDragging) return;
    dragRef.current.isDragging = false;
    try {
      (e.target as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play().catch(() => {});
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.duration) {
      setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = pct * videoRef.current.duration;
    }
  };

  const handleExpand = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHoverChange = (hover: boolean) => {
    setIsHovered(hover);
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    if (hover && isPlaying) {
      hoverTimeout.current = setTimeout(() => setIsHovered(false), 2500);
    }
  };

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const isInstagram = currentSrc.includes("instagram.com");

  const getInstagramEmbedUrl = (url: string) => {
    let cleanUrl = url.split("?")[0];
    if (!cleanUrl.endsWith("/")) {
      cleanUrl += "/";
    }
    return `${cleanUrl}embed/captioned/`;
  };

  const containerStyle: React.CSSProperties = isPip
    ? {
        width: isMobile ? "100%" : "320px",
        height: isMobile ? "auto" : "180px",
        top: isMobile ? "auto" : `calc(100vh - 180px - 24px + ${dragPos.y}px)`,
        left: isMobile ? "0" : `calc(100vw - 320px - 24px + ${dragPos.x}px)`,
        bottom: isMobile ? "0" : "auto",
        borderRadius: isMobile ? "16px 16px 0 0" : "16px",
        backgroundColor: "#0e0e0e"
      }
    : {
        width: "100vw",
        height: "100vh",
        top: "0px",
        left: "0px",
        borderRadius: "0px",
        backgroundColor: "rgba(10,9,8,0.96)"
      };

  const transitionClass = dragRef.current.isDragging
    ? ""
    : "transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)]";

  return (
    <div
      className={`fixed z-[9999] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl flex items-center justify-center select-none ${transitionClass}`}
      style={{ ...containerStyle, touchAction: isPip ? "none" : "auto" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => handleHoverChange(true)}
      onMouseLeave={() => handleHoverChange(false)}
      onMouseMove={() => handleHoverChange(true)}
    >
      {!isPip && <div className="absolute inset-0 z-0 cursor-pointer" onClick={onClose} />}

      {isInstagram ? (
        <div
          className={`relative z-10 flex items-center justify-center transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isPip
              ? "w-full h-full"
              : "w-[92%] sm:w-[350px] md:w-[380px] h-[78vh] sm:h-[82vh] md:h-[85vh] max-h-[780px] rounded-[16px] overflow-hidden shadow-[0_0_80px_rgba(193,39,45,0.25)] border border-white/10 bg-[#121212]"
          }`}
        >
          <iframe
            src={getInstagramEmbedUrl(currentSrc)}
            className="w-full h-full border-0 rounded-[16px]"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            title="Instagram Reel Video"
          />
        </div>
      ) : (
        <video
          ref={videoRef}
          src={currentSrc}
          className={`relative z-10 w-full object-cover transition-all duration-[400ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
            isPip
              ? "h-full"
              : "max-w-[900px] w-[90%] max-h-[80vh] rounded-[8px] shadow-[0_0_80px_rgba(220,38,38,0.2)] border border-white/10"
          }`}
          autoPlay
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
          onClick={togglePlay}
        />
      )}

      {/* Controls Overlay */}
      <div
        className={`absolute inset-0 z-20 flex flex-col justify-between p-4 pointer-events-none transition-opacity duration-300 no-drag ${
          isHovered || !isPlaying || !isPip ? "opacity-100" : "opacity-0"
        }`}
        style={
          isPip
            ? {
                background:
                  "linear-gradient(to top, rgba(14,14,14,0.9) 0%, transparent 40%, rgba(14,14,14,0.4) 100%)"
              }
            : {}
        }
      >
        <div className={`flex items-center justify-end gap-3 pointer-events-auto ${!isPip ? "absolute top-6 right-6" : ""}`}>
          {!isPip && !isInstagram && (
            <label className="h-8 flex items-center justify-center rounded-[4px] bg-[#dc2626] text-white hover:bg-[#b91c1c] transition-all cursor-pointer px-4 border border-[#dc2626] hover:border-[#b91c1c] uppercase text-[11px] font-sans font-bold tracking-wider gap-2 shadow-md">
              <svg width="12" height="12" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" fill="none">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
              </svg>
              <span>Play Custom Video</span>
              <input type="file" accept="video/*" onChange={handleVideoFileChange} className="hidden" />
            </label>
          )}
          {isPip && (
            <button
              onClick={handleExpand}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all hover:scale-110"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </button>
          )}
          <button
            onClick={onClose}
            className={`w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white/20 transition-all hover:scale-110 ${
              !isPip ? "text-white/60 bg-transparent w-auto px-2 uppercase text-[12px] tracking-widest gap-2" : ""
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
            {!isPip && "Close"}
          </button>
        </div>

        {!isInstagram && (
          <div
            className={`flex flex-col gap-3 pointer-events-auto ${
              !isPip ? "absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-[800px]" : ""
            }`}
          >
            <div
              className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer relative overflow-hidden group"
              onClick={handleSeek}
            >
              <div
                className="absolute top-0 left-0 h-full bg-[#dc2626] transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>

            <div className="flex items-center justify-between px-1 pb-1">
              <button onClick={togglePlay} className="text-white hover:text-[#dc2626] transition-colors drop-shadow-md">
                {isPlaying ? (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                ) : (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 4v16l13-8z" />
                  </svg>
                )}
              </button>
              {!isPip && (
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#dc2626] rounded-full" />
                  <span className="font-sans text-[11px] text-white/50 uppercase tracking-widest font-bold">
                    Good Choice Restaurant
                  </span>
                </div>
              )}
              <button onClick={toggleMute} className="text-white hover:text-[#dc2626] transition-colors drop-shadow-md">
                {isMuted ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11 5L6 9H2v6h4l5 4V5zm8.54 7c0-1.77-1.02-3.29-2.54-4.03v8.05c1.52-.73 2.54-2.25 2.54-4.02zM16 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                    <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" strokeWidth="2" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11 5L6 9H2v6h4l5 4V5zm8.54 7c0-1.77-1.02-3.29-2.54-4.03v8.05c1.52-.73 2.54-2.25 2.54-4.02zM16 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
