export type Department =
  | "Core"
  | "Technical"
  | "Placement Turnaround"
  | "Corporate & Alumni Relations"
  | "Training & Preparation"
  | "Operations"
  | "Media Team"
  | "Design Team"
  | "Research & Higher Studies"
  | "Strategic Intelligence"
  | "PR & Outreach";

export interface BaseMember {
  id: string;
  name: string;
  role: string;
  department: Department;
  /** Optional real image path; falls back to the AlphabetAvatar placeholder. */
  imageUrl?: string;
  initials: string;
  order: number;
  /** Optional image scale factor (e.g. 1.2 for slight zoom). */
  zoom?: number;
  /** Optional hover quote shown in a floating bubble above the card. */
  quote?: string;
  /** Optional click-activated popup card shown above the member card. */
  clickPopup?: {
    quote: string;
    imageUrl: string;
    minClicks: number;
    maxClicks: number;
  };
  /** Optional click-activated temporary portrait flip. */
  flipImage?: {
    imageUrl: string;
    clicks: number;
    durationMs: number;
    fit?: "cover" | "contain";
  };
}

export interface CoreMember extends BaseMember {
  /** Short uppercase cap, e.g. "PRESIDENT", "SYSTEMS LEAD". */
  leadRole: string;
  /** e.g. "2025 — PRESENT" */
  tenure?: string;
  bioSnippet?: string;
}

export interface SubMember extends BaseMember {
  /** e.g. "Frontend Core", "UI/UX", "Backend" */
  teamSubgroup?: string;
}
