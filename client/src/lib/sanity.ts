/*
 * Sanity CMS integration (optional) / Интеграция с Sanity CMS (опционально)
 * Sanity disabled — always returns null / Sanity отключён — всегда null
 * To enable: install @sanity/client, set VITE_SANITY_PROJECT_ID
 */

export function sanityImageUrl(_source: unknown): string {
  return "";
}

export interface SanityBentoCard {
  cardId: string;
  title: string;
  subtitle?: string;
  image?: { _ref?: string };
  hintText?: string;
  linkUrl?: string;
  aspectRatio?: string;
}

export interface SanityModalContent {
  cardId: string;
  title: string;
  subtitle?: string;
  body?: string;
}

export interface SanityFooter {
  orgNumber?: string;
  copyright?: string;
}

export interface SanityCoachingSection {
  tabId: string;
  tabLabel: string;
  body?: string;
}

export interface SanityCoachingModal {
  title?: string;
  sections?: SanityCoachingSection[];
  formTitle?: string;
  successTitle?: string;
  successMessage?: string;
}

export interface SanityConditionsModal {
  title?: string;
  rulesTabLabel?: string;
  rulesTitle?: string;
  rulesBody?: string;
  termsTabLabel?: string;
  termsTitle?: string;
  termsBody?: string;
}

export interface ResolvedBentoCard {
  title: string;
  imageUrl: string;
  subtitle?: string;
  hintText?: string;
  linkUrl?: string;
  aspectRatio?: string;
}

export interface SanityHomePage {
  cards: SanityBentoCard[];
  modalContents: SanityModalContent[];
  footer: SanityFooter | null;
  coachingModal: SanityCoachingModal | null;
  conditionsModal: SanityConditionsModal | null;
}

export async function fetchHomePage(): Promise<SanityHomePage | null> {
  return null;
}
