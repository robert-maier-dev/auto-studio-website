import { NextResponse, type NextRequest } from "next/server";
import { serviceSlugs } from "@/data/service-slugs";
import { workSlugs } from "@/data/work-slugs";
import { getDictionary, isLocale } from "@/lib/i18n";

type ContentSection = "services" | "works";

function localizedNotFound(locale: "ru" | "kk", section: ContentSection) {
  const copy = getDictionary(locale);
  const sectionLabel = copy.navigation[section];
  const message =
    section === "works"
      ? locale === "ru"
        ? "Проверьте адрес или откройте каталог работ."
        : "Мекенжайды тексеріңіз немесе жұмыстар каталогын ашыңыз."
      : copy.pages.notFoundMessage;
  const html = [
    "<!doctype html>",
    '<html lang="' + locale + '">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="robots" content="noindex">',
    "<title>404 · " + copy.pages.notFound + " | Auto Studio</title>",
    "<style>",
    "*,*::before,*::after{box-sizing:border-box}",
    "body{margin:0;background:#f1f3f2;color:#101418;font:16px/1.6 Arial,sans-serif}",
    "main{display:grid;min-height:100vh;align-content:center;padding:clamp(2rem,8vw,7rem);}",
    ".mark{margin:0 0 2rem;font-size:.75rem;font-weight:700;letter-spacing:.16em}",
    ".panel{max-width:54rem;border-left:3px solid #c6f36b;padding-left:clamp(1.25rem,4vw,3.25rem)}",
    ".code{margin:0 0 .8rem;color:#718027;font-size:.75rem;font-weight:700;letter-spacing:.12em}",
    "h1{max-width:12ch;margin:0;font-size:clamp(3rem,9vw,7rem);letter-spacing:-.07em;line-height:.98;overflow-wrap:anywhere}",
    ".message{max-width:38rem;margin:1.25rem 0 0;color:#566168}",
    ".links{display:flex;flex-wrap:wrap;gap:1rem;margin-top:2rem}",
    "a{display:inline-flex;min-height:3rem;align-items:center;padding:.7rem 1rem;color:#101418;font-weight:700;text-decoration:none}",
    ".primary{background:#c6f36b}",
    "a:focus-visible{outline:3px solid #718027;outline-offset:3px}",
    "</style>",
    "</head>",
    "<body>",
    '<main><p class="mark">AUTO STUDIO</p><section class="panel" aria-labelledby="not-found-title">',
    '<p class="code">404</p>',
    '<h1 id="not-found-title">' + copy.pages.notFound + "</h1>",
    '<p class="message">' + message + "</p>",
    '<nav class="links" aria-label="' + copy.navigation.label + '">',
    '<a class="primary" href="/' + locale + "/" + section + '">' + sectionLabel + "</a>",
    '<a href="/' + locale + '">' + copy.navigation.home + "</a>",
    "</nav></section></main>",
    "</body></html>",
  ].join("");

  return new NextResponse(html, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex",
    },
  });
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/ru", request.url));
  }

  const match = request.nextUrl.pathname.match(
    /^\/(ru|kk)\/(services|works)\/([^/]+)\/?$/,
  );

  if (match && isLocale(match[1])) {
    const locale = match[1];
    const section = match[2] as ContentSection;
    const slug = match[3];
    const validSlugs = section === "works" ? workSlugs : serviceSlugs;
    if (!(validSlugs as readonly string[]).includes(slug)) {
      return localizedNotFound(locale, section);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/:locale/services/:slug", "/:locale/works/:slug"],
};
