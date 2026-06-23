import type { SiteFooterLink } from "@/lib/types/site-footer";

export const getVisibleSiteFooterExtraLinks = (
  links: readonly SiteFooterLink[],
): SiteFooterLink[] =>
  links.filter(
    (link) => link.href.trim().length > 0 && link.label.trim().length > 0,
  );
