import type { TeamMember } from "@/types";

/**
 * Add real people here when you are ready to publish names and bios.
 * While this list is empty, the About page shows the practice's roles instead of invented profiles.
 */
export const TEAM: TeamMember[] = [];

export const PRACTICE_ROLES = [
  { role: "Strategy partner", layers: "Strategy · Season", body: "Leads diagnosis, positioning, and the big decisions about what the brand stands for and when it should change." },
  { role: "Expression partner", layers: "Expression · Structure", body: "Leads naming, identity, voice, and the way offers and brands fit together so customers can navigate them." },
  { role: "Stewardship partner", layers: "Encounter · Stewardship · Evidence · Governance", body: "Leads the work that makes the brand real day to day: customer experience, ownership, measurement, and decision rights." },
] as const;
