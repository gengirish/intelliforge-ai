import { siteConfig } from "./constants";

/**
 * Spread into every page's `metadata.openGraph`. Next.js replaces (does not
 * merge) the root layout's openGraph when a page sets its own, so without this
 * `og:site_name` silently disappeared on every page except the home page.
 * site_name is the registered business name, which WhatsApp link previews and
 * the WhatsApp display-name review read.
 */
export const baseOpenGraph = {
  siteName: siteConfig.legalName,
  locale: "en_IN",
  type: "website",
} as const;
