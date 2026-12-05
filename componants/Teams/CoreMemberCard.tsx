"use client";

import { useEffect, useState } from "react";
import AlphabetAvatar from "./AlphabetAvatar";
import { DEPARTMENT_CODES } from "./team-data";
import type { CoreMember } from "./types";

function refCode(order: number): string {
  return `DCC-${String(order).padStart(2, "0")}`;
}

/**
 * Heroic 3:4 portrait panel with a hairline-separated metadata row:
 * uppercase sans name, muted serif designation, mono cap bar.
 */
export default function CoreMemberCard({ member }: { member: CoreMember }) {
  const flipImage = member.flipImage;
  const [clicks, setClicks] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!flipped || !flipImage) return;
    const timer = window.setTimeout(
      () => setFlipped(false),
      flipImage.durationMs,
    );
    return () => window.clearTimeout(timer);
  }, [flipped, flipImage]);

  const handlePortraitClick = () => {
    if (!flipImage || flipped) return;
    const next = clicks + 1;
    if (next >= flipImage.clicks) {
      setClicks(0);
      setFlipped(true);
    } else {
      setClicks(next);
    }
  };

  const frontAvatar = (
    <AlphabetAvatar
      name={member.name}
      initials={member.initials}
      src={member.imageUrl}
      variant="portrait"
      zoom={member.zoom}
      refCode={refCode(member.order)}
      deptCode={DEPARTMENT_CODES[member.department]}
      tenure={member.tenure}
    />
  );

  return (
    <article className="group flex h-full flex-col bg-transparent transition-colors duration-300 hover:bg-[#555555]/[0.04]">
      <div className="border-b border-black/15">
        {flipImage ? (
          <button
            type="button"
            onClick={handlePortraitClick}
            aria-label={`${member.name} portrait`}
            className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left [perspective:1000px]"
          >
            <div
              className="relative transition-transform duration-500 [transform-style:preserve-3d]"
              style={{
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              <div
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(0deg) translateZ(1px)",
                }}
              >
                {frontAvatar}
              </div>
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg) translateZ(1px)",
                }}
              >
                <AlphabetAvatar
                  name={member.name}
                  initials={member.initials}
                  src={flipImage.imageUrl}
                  variant="portrait"
                  fit={flipImage.fit}
                  refCode={refCode(member.order)}
                  deptCode={DEPARTMENT_CODES[member.department]}
                  tenure={member.tenure}
                />
              </div>
            </div>
          </button>
        ) : (
          frontAvatar
        )}
      </div>
      <div className="flex flex-1 flex-col p-2 md:p-4">
        <h3 className="text-[11px] font-bold tracking-[0.10em] uppercase text-[#111111] md:text-[15px] md:tracking-[0.12em]">
          {member.name}
        </h3>
        <p className="mt-0.5 font-serif text-xs text-[#666666] italic transition-colors duration-300 group-hover:text-[#555555] md:text-sm">
          {member.role}
        </p>
      </div>
    </article>
  );
}
