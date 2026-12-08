"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/language-switcher";
import type { Dictionary, Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
  copy: Dictionary;
};

export function SiteHeader({ locale, copy }: SiteHeaderProps) {
  const pathname = usePathname() ?? `/${locale}`;
  const [openOnPath, setOpenOnPath] = useState<string | null>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuOpen = openOnPath === pathname;
  const closeMenu = () => setOpenOnPath(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuToggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) closeMenu();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpointChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [menuOpen]);

  const navItems = [
    { href: `/${locale}/services`, label: copy.navigation.services },
    { href: `/${locale}/works`, label: copy.navigation.works },
    { href: `/${locale}/about`, label: copy.navigation.about },
    { href: `/${locale}/contacts`, label: copy.navigation.contacts },
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner page-container">
        <Link className="brand" href={`/${locale}`} onClick={closeMenu}>
          <span className="brand__mark" aria-hidden="true">
            {copy.brand.mark}
          </span>
          <span className="brand__name">
            <span>{copy.brand.lineOne}</span>
            <span>{copy.brand.lineTwo}</span>
          </span>
        </Link>

        <nav
          className="site-navigation"
          aria-label={copy.navigation.label}
          id="primary-navigation"
          data-open={menuOpen}
        >
          <ul className="site-navigation__list">
            {navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <li key={item.href}>
                  <Link
                    className="site-navigation__link"
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mobile-navigation__actions">
            <LanguageSwitcher
              locale={locale}
              label={copy.header.languageLabel}
              russianLabel={copy.header.russian}
              kazakhLabel={copy.header.kazakh}
              russianCode={copy.brand.russianCode}
              kazakhCode={copy.brand.kazakhCode}
              onNavigate={closeMenu}
            />
            <Link
              className="contact-link"
              href={`/${locale}/contacts`}
              onClick={closeMenu}
            >
              {copy.header.contactAction}
              <span className="contact-link__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher
            locale={locale}
            label={copy.header.languageLabel}
            russianLabel={copy.header.russian}
            kazakhLabel={copy.header.kazakh}
            russianCode={copy.brand.russianCode}
            kazakhCode={copy.brand.kazakhCode}
          />
          <Link className="contact-link" href={`/${locale}/contacts`}>
            {copy.header.contactAction}
            <span className="contact-link__arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? copy.header.closeMenu : copy.header.openMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setOpenOnPath(menuOpen ? null : pathname)}
        >
          <span className="menu-toggle__icon" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
