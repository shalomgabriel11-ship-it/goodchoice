import React from "react";

export interface MenuItem {
  id: number;
  cat: string;
  name: string;
  price: number;
  time: number;
  kcal: number;
  desc: string;
  badge: string | null;
  emoji: string;
  tags: string[];
  image?: string;
  videoUrl?: string;
}

export interface CartItem extends MenuItem {
  qty: number;
}

export interface Partner {
  name: string;
  bg: string;
  logo: React.ReactNode;
}

export interface GalleryPost {
  emoji: string;
  caption: string;
  likes: number;
  category?: 'weddings' | 'corporate' | 'ramadan' | 'family' | 'regular';
  mediaType?: 'image' | 'video';
  mediaUrl?: string;
  videoUrl?: string;
}
