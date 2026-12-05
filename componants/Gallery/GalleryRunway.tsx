"use client";

import { useCallback, useMemo } from "react";
import { Affiliation, Tag } from "@/componants/Shared/Separators";
import { site } from "@/content/site";
import { resolveMediaUrl } from "@/lib/cloudinary";
import FlexCarousel, { type FlexCarouselItem } from "./FlexCarousel";
import styles from "./Gallery.module.css";
import type { GalleryImage } from "./types";

interface GalleryRunwayProps {
  images: GalleryImage[];
  onSelectImage: (image: GalleryImage, rect: DOMRect | null) => void;
  onActiveIndexChange?: (index: number) => void;
  /** Lets the page find a card element later (detail transition). */
  registerCard?: (id: string, element: HTMLElement | null) => void;
}

export function GalleryRunway({
  images,
  onSelectImage,
  onActiveIndexChange,
}: GalleryRunwayProps) {
  const carouselItems = useMemo<FlexCarouselItem[]>(
    () =>
      images.map((img) => ({
        src: resolveMediaUrl(img.src),
        alt: img.alt,
        title: img.title,
        subtitle: img.category,
      })),
    [images],
  );

  const handleChange = useCallback(
    (index: number) => {
      onActiveIndexChange?.(index);
    },
    [onActiveIndexChange],
  );

  const handleSelect = useCallback(
    (index: number) => {
      const image = images[index];
      if (image) {
        onSelectImage(image, null);
      }
    },
    [images, onSelectImage],
  );

  return (
    <section
      className={styles.runwayStage}
      aria-label="Horizontal visual gallery runway"
    >
      <FlexCarousel
        items={carouselItems}
        preset="liquid"
        intro="rise"
        cardHeight={0.54}
        gap={14}
        radius={0}
        fit="natural"
        focusOnClick={false}
        autoplay
        interval={4}
        captions
        captureWheel={false}
        onChange={handleChange}
        onSelect={handleSelect}
      />
      <div className={styles.floor} aria-hidden="true" />
      <div className={styles.chrome}>
        <span>
          <Tag
            category="FEATURED"
            label={String(images.length).padStart(2, "0")}
          />
        </span>
        <span>
          <Affiliation
            institution="BENNETT UNIVERSITY"
            school={site.school.toUpperCase()}
          />
        </span>
      </div>
    </section>
  );
}
