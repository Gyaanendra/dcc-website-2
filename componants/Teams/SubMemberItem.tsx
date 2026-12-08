"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { resolveMediaUrl } from "@/lib/cloudinary";
import AlphabetAvatar from "./AlphabetAvatar";
import type { SubMember } from "./types";

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Directory row — 80px square photo badge on the left, stacked uppercase
 * name + muted serif role on the right. Photos sit grayscale and gain full
 * colour on hover.
 */
export default function SubMemberItem({ member }: { member: SubMember }) {
  const photoSrc = member.imageUrl ? resolveMediaUrl(member.imageUrl) : null;
  const clickPopup = member.clickPopup;
  const flipImage = member.flipImage;
  const [clicks, setClicks] = useState(0);
  const [targetClicks, setTargetClicks] = useState<number | null>(null);
  const [popupOpen, setPopupOpen] = useState(false);
  const [flipClicks, setFlipClicks] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (!clickPopup) return;
    setTargetClicks(randomBetween(clickPopup.minClicks, clickPopup.maxClicks));
  }, [clickPopup]);

  useEffect(() => {
    if (!flipped || !flipImage) return;
    const timer = window.setTimeout(
      () => setFlipped(false),
      flipImage.durationMs,
    );
    return () => window.clearTimeout(timer);
  }, [flipped, flipImage]);

  useEffect(() => {
    if (!quoteOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuoteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quoteOpen]);

  const handleCardClick = () => {
    if (member.quote) {
      setQuoteOpen((open) => !open);
    }

    if (clickPopup && targetClicks !== null) {
      if (popupOpen) {
        setPopupOpen(false);
        setClicks(0);
        setTargetClicks(
          randomBetween(clickPopup.minClicks, clickPopup.maxClicks),
        );
        return;
      }
      const next = clicks + 1;
      if (next >= targetClicks) {
        setClicks(0);
        setPopupOpen(true);
      } else {
        setClicks(next);
      }
    }

    if (flipImage && !flipped) {
      const nextFlip = flipClicks + 1;
      if (nextFlip >= flipImage.clicks) {
        setFlipClicks(0);
        setFlipped(true);
      } else {
        setFlipClicks(nextFlip);
      }
    }
  };

  const activeImage =
    flipped && flipImage ? flipImage.imageUrl : member.imageUrl;
  const activeFit = flipped && flipImage?.fit ? flipImage.fit : "cover";
  const isInteractive = Boolean(clickPopup || flipImage || member.quote);

  const cardContent = (
    <>
      <div className="[perspective:800px]">
        <div
          className="transition-transform duration-500 [transform-style:preserve-3d]"
          style={{
            transform: flipped ? "rotateY(360deg)" : "rotateY(0deg)",
          }}
        >
          <AlphabetAvatar
            name={member.name}
            initials={member.initials}
            src={activeImage}
            variant="square"
            fit={activeFit}
          />
        </div>
      </div>
      <div className="min-w-0 text-left">
        <p className="truncate text-[10.5px] font-bold tracking-[0.10em] uppercase text-[#111111] md:text-[12.5px] md:tracking-[0.12em]">
          {member.name}
        </p>
        <p className="mt-0.5 truncate font-serif text-xs text-[#666666] italic transition-colors duration-300 group-hover:text-[#555555] md:mt-1 md:text-sm">
          {member.role}
        </p>
      </div>
    </>
  );

  return (
    <div
      className={`group relative flex items-center gap-2 bg-transparent px-2 py-3 transition-colors duration-300 hover:z-20 hover:bg-[#555555]/[0.05] md:gap-4 md:px-4 md:py-4 ${
        popupOpen ? "z-30" : ""
      }`}
    >
      {member.quote && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setQuoteOpen(false)}
            className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
              quoteOpen
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0 group-hover:opacity-100"
            }`}
          />
          <div
            className={`fixed top-1/2 left-1/2 z-50 flex w-[min(92vw,580px)] -translate-x-1/2 -translate-y-1/2 items-center gap-5 rounded-2xl border border-black/15 bg-white p-6 shadow-[0_28px_72px_rgba(0,0,0,0.26)] transition-all duration-300 ease-out sm:gap-6 sm:p-7 ${
              quoteOpen
                ? "pointer-events-auto scale-100 opacity-100"
                : "pointer-events-none scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100"
            }`}
          >
            {photoSrc && (
              <div className="relative h-28 w-28 flex-none overflow-hidden rounded-xl border border-black/10 sm:h-32 sm:w-32">
                <Image
                  src={photoSrc}
                  alt={member.name}
                  fill
                  sizes="128px"
                  unoptimized
                  className="object-cover grayscale-0"
                />
              </div>
            )}
            <div className="min-w-0">
              <h3 className="m-0 font-serif text-xl leading-snug font-normal italic text-[#111111] opacity-100 sm:text-2xl">
                &ldquo;{member.quote}&rdquo;
              </h3>
              <p className="mt-2.5 font-mono text-[11px] tracking-[0.14em] uppercase text-[#555555]">
                {member.name} · {member.role}
              </p>
            </div>
          </div>
        </>
      )}
      {clickPopup && popupOpen && (
        <div className="pointer-events-none absolute bottom-full left-2 z-40 mb-3 flex w-[min(90vw,460px)] items-center gap-4 rounded-2xl border border-[#f65b62]/35 bg-gradient-to-br from-white via-[#fff8f8] to-[#ffeff0] p-4 shadow-[0_0_42px_rgba(246,91,98,0.32),0_20px_56px_rgba(0,0,0,0.22)] ring-1 ring-white/80 sm:p-5">
          <div className="relative h-20 w-20 flex-none overflow-hidden rounded-xl border border-[#f65b62]/30 shadow-[0_0_20px_rgba(246,91,98,0.22)] sm:h-24 sm:w-24">
            <Image
              src={resolveMediaUrl(clickPopup.imageUrl)}
              alt={member.name}
              fill
              sizes="96px"
              unoptimized
              className="object-cover grayscale-0"
            />
          </div>
          <div className="min-w-0">
            <p className="mb-1 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[#f65b62]">
              {member.name} · {member.role}
            </p>
            <h2 className="m-0 font-serif text-xl leading-tight font-normal italic text-[#111111] sm:text-2xl">
              &ldquo;{clickPopup.quote}&rdquo;
            </h2>
          </div>
        </div>
      )}
      {isInteractive ? (
        <button
          type="button"
          onClick={handleCardClick}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left md:gap-4"
        >
          {cardContent}
        </button>
      ) : (
        cardContent
      )}
    </div>
  );
}
