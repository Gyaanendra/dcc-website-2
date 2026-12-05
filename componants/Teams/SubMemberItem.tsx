import Image from "next/image";
import { resolveMediaUrl } from "@/lib/cloudinary";
import AlphabetAvatar from "./AlphabetAvatar";
import type { SubMember } from "./types";

/**
 * Directory row — 80px square photo badge on the left, stacked uppercase
 * name + muted serif role on the right. Photos sit grayscale and gain full
 * colour on hover.
 */
export default function SubMemberItem({ member }: { member: SubMember }) {
  const photoSrc = member.imageUrl ? resolveMediaUrl(member.imageUrl) : null;

  return (
    <div className="group relative flex items-center gap-2 bg-transparent px-2 py-3 transition-colors duration-300 hover:z-20 hover:bg-[#555555]/[0.05] md:gap-4 md:px-4 md:py-4">
      {member.quote && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 ease-out group-hover:opacity-100"
          />
          <div className="pointer-events-none fixed top-1/2 left-1/2 z-50 flex w-[min(92vw,580px)] -translate-x-1/2 -translate-y-1/2 scale-95 items-center gap-5 rounded-2xl border border-black/15 bg-white p-6 opacity-0 shadow-[0_28px_72px_rgba(0,0,0,0.26)] transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100 sm:gap-6 sm:p-7">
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
      <AlphabetAvatar
        name={member.name}
        initials={member.initials}
        src={member.imageUrl}
        variant="square"
      />
      <div className="min-w-0">
        <p className="truncate text-[10.5px] font-bold tracking-[0.10em] uppercase text-[#111111] md:text-[12.5px] md:tracking-[0.12em]">
          {member.name}
        </p>
        <p className="mt-0.5 truncate font-serif text-xs text-[#666666] italic transition-colors duration-300 group-hover:text-[#555555] md:mt-1 md:text-sm">
          {member.role}
        </p>
      </div>
    </div>
  );
}
