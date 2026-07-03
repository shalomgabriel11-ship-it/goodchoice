import React, { useState, useEffect } from "react";

interface SafeVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
}

// Global cache to avoid re-fetching video blobs on list re-renders
const blobCache: Record<string, string> = {};

export const SafeVideo: React.FC<SafeVideoProps> = ({ src, onTimeUpdate, className, ...props }) => {
  const [videoSrc, setVideoSrc] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!src) return;

    if (blobCache[src]) {
      setVideoSrc(blobCache[src]);
      setLoading(false);
      return;
    }

    let isMounted = true;

    fetch(src)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load video asset");
        return res.blob();
      })
      .then((blob) => {
        if (isMounted) {
          const blobUrl = URL.createObjectURL(blob);
          blobCache[src] = blobUrl;
          setVideoSrc(blobUrl);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error playing secure video:", err);
        if (isMounted) {
          // Fallback to direct src if blob creation fails
          setVideoSrc(src);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [src]);

  if (loading) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gray-950/30">
        <div className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <video
      src={videoSrc}
      className={className}
      onTimeUpdate={onTimeUpdate}
      {...props}
    />
  );
};
