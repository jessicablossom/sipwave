"use client";

import {
  SITE_FOOTER_AUTHOR,
  SITE_FOOTER_EXTRA_LINKS,
} from "@/lib/constants/site-footer";
import { useLocale } from "@/contexts/LocaleContext";
import { getVisibleSiteFooterExtraLinks } from "@/lib/site-footer";

export function SiteFooter() {
  const { t } = useLocale();
  const extras = getVisibleSiteFooterExtraLinks(SITE_FOOTER_EXTRA_LINKS);

  return (
    <footer
      aria-label={t.footerAriaLabel}
      className="relative z-10 mt-auto shrink-0 px-4 pb-6 pt-8"
    >
      <p className="text-center text-xs leading-relaxed text-sip-950/50">
        <span>{t.footerCredits} </span>
        <a
          className="font-medium text-sip-950/80 underline decoration-sip-950/20 underline-offset-2 transition hover:decoration-sip-950/50"
          href={SITE_FOOTER_AUTHOR.href}
          rel="noopener noreferrer"
          target="_blank"
        >
          {SITE_FOOTER_AUTHOR.label}
        </a>
        {extras.length > 0 ? (
          <>
            <span aria-hidden="true" className="px-1.5 text-sip-950/40">
              ·
            </span>
            {extras.map((link, index) => (
              <span key={`${link.label}-${link.href}`}>
                {index > 0 ? (
                  <span aria-hidden="true" className="px-1.5 text-sip-950/40">
                    ·
                  </span>
                ) : null}
                <a
                  className="font-medium text-sip-950/80 underline decoration-sip-950/20 underline-offset-2 transition hover:decoration-sip-950/50"
                  href={link.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </>
        ) : null}
        .
      </p>
    </footer>
  );
}
