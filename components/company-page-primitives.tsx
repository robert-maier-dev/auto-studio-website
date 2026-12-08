import Link from "next/link";
import type { Locale } from "@/lib/i18n";

type BreadcrumbsProps = {
  locale: Locale;
  label: string;
  home: string;
  current: string;
  light?: boolean;
};

export function CompanyBreadcrumbs({
  locale,
  label,
  home,
  current,
  light = false,
}: BreadcrumbsProps) {
  return (
    <nav
      className={`company-breadcrumbs${light ? " company-breadcrumbs--light" : ""}`}
      aria-label={label}
    >
      <ol>
        <li>
          <Link href={`/${locale}`}>{home}</Link>
        </li>
        <li>
          <span aria-current="page">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
