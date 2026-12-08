"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  russianLabel: string;
  kazakhLabel: string;
  russianCode: string;
  kazakhCode: string;
  onNavigate?: () => void;
};

export function LanguageSwitcher({
  locale,
  label,
  russianLabel,
  kazakhLabel,
  russianCode,
  kazakhCode,
  onNavigate,
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const alternatePath = (target: Locale) =>
    pathname.replace(/^\/(ru|kk)(?=\/|$)/, `/${target}`);

  return (
    <nav className="language-switcher" aria-label={label}>
      <Link
        className="language-switcher__link"
        href={alternatePath("ru")}
        aria-current={locale === "ru" ? "page" : undefined}
        hrefLang="ru"
        onClick={onNavigate}
      >
        {russianCode}
        <span className="sr-only">{russianLabel}</span>
      </Link>
      <span className="language-switcher__divider" aria-hidden="true">
        /
      </span>
      <Link
        className="language-switcher__link"
        href={alternatePath("kk")}
        aria-current={locale === "kk" ? "page" : undefined}
        hrefLang="kk"
        onClick={onNavigate}
      >
        {kazakhCode}
        <span className="sr-only">{kazakhLabel}</span>
      </Link>
    </nav>
  );
}
