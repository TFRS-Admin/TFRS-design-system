"use client";

import type { CoverflowCarouselItem } from './Component';
import CoverflowCarousel from './Component';

import { GALLERY_ART } from "./shared/gallery-art";

const ART = [
  GALLERY_ART.terraces,
  GALLERY_ART.cove,
  GALLERY_ART.glacier,
  GALLERY_ART.terracotta,
];

const items: CoverflowCarouselItem[] = ART.map(({ alt, src }) => ({
  alt,
  id: src,
  image: src,
}));

export default function CoverflowCarouselDemo() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-12">
      <CoverflowCarousel autoplay autoplayDelay={4000} items={items} loop />
    </div>
  );
}
