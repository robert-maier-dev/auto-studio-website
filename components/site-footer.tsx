import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

type SiteFooterProps = {
  locale: Locale;
  copy: Dictionary;
};

export function SiteFooter({ locale, copy }: SiteFooterProps) {
  const items = [
    { href: `/${locale}`, label: copy.navigation.home },
    { href: `/${locale}/services`, label: copy.navigation.services },
    { href: `/${locale}/works`, label: copy.navigation.works },
    { href: `/${locale}/about`, label: copy.navigation.about },
    { href: `/${locale}/contacts`, label: copy.navigation.contacts },
    { href: `/${locale}/privacy`, label: copy.navigation.privacy },
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-container">
        <div>
          <Link className="brand" href={`/${locale}`}>
            <span className="brand__mark" aria-hidden="true">
              {copy.brand.mark}
            </span>
            <span className="brand__name">
              <span>{copy.brand.lineOne}</span>
              <span>{copy.brand.lineTwo}</span>
            </span>
          </Link>
          <p className="site-footer__description">{copy.footer.description}</p>
          <p className="site-footer__note">{copy.footer.note}</p>
        </div>

        <nav
          className="footer-navigation"
          aria-label={copy.footer.navigationLabel}
        >
          <p className="footer-navigation__title">
            {copy.footer.navigationLabel}
          </p>
          <ul className="footer-navigation__list">
            {items.map((item) => (
              <li key={item.href}>
                <Link className="footer-navigation__link" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="site-footer__bottom page-container">
        <span>{copy.footer.copyright}</span>
      </div>
    </footer>
  );
}
