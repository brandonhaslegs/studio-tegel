"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useLayoutEffect, useState } from "react";
import { StudioTegelMark } from "@/components/studio-tegel-mark";
import { type Locale, type Localized, basePath, localeFromPath, locales, localizedHref, pagePath } from "@/lib/i18n";
import { documentTitle } from "@/lib/metadata";

const copy: Localized<{ nav: string; home: string; links: { label: string; path: string }[]; menu: string; close: string; tagline: string; email: string; language: string }> = {
  de: { nav: "Hauptnavigation", home: "Studio Tegel, Startseite", links: [{ label: "Projekte", path: "/projects" }, { label: "Services", path: "/services" }, { label: "Studio", path: "/studio" }, { label: "Kontakt", path: "/contact" }], menu: "Menü", close: "Schließen", tagline: "Maßgefertigte Innenräume und Möbel aus Berlin.", email: "E-Mail", language: "Sprache" },
  en: { nav: "Main navigation", home: "Studio Tegel, home", links: [{ label: "Projects", path: "/projects" }, { label: "Services", path: "/services" }, { label: "Studio", path: "/studio" }, { label: "Contact", path: "/contact" }], menu: "Menu", close: "Close", tagline: "Custom interiors and furniture from Berlin.", email: "Email", language: "Language" },
};

const languageNames: Localized = { de: "Deutsch", en: "English" };

// DE / EN swaps the language in place: it rewrites the address to the same page in the other
// language (history.replaceState, which Next.js passes on to usePathname), and every component
// re-renders with the other text. Nothing reloads and nothing animates in again. The links stay
// real links, so opening one in a new tab, or a click before the page is interactive, still works.
function swapLanguage(event: React.MouseEvent<HTMLAnchorElement>, target: Locale, path: string) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  window.history.replaceState(null, "", pagePath(target, path) + window.location.hash);
  document.title = documentTitle(target, path);
}

function LanguageSwitch({ locale, path }: { locale: Locale; path: string }) {
  return <div className="nav-text flex items-start gap-3" role="group" aria-label={copy[locale].language}>
    {locales.map((target) => target === locale
      ? <span aria-current="true" className="border-b border-current pb-1" key={target} title={languageNames[target]}>{target.toUpperCase()}</span>
      : <a aria-label={languageNames[target]} className="hover:underline" href={pagePath(target, path)} hrefLang={target} key={target} lang={target} onClick={(event) => swapLanguage(event, target, path)}>{target.toUpperCase()}</a>)}
  </div>;
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const pathname = usePathname();
  const path = basePath(pathname);
  const locale = localeFromPath(pathname);
  const text = copy[locale];
  const links = text.links.map((link) => ({ ...link, href: localizedHref(locale, link.path) }));
  const isActive = (linkPath: string) => path === linkPath || path.startsWith(`${linkPath}/`);
  const isProjectPage = path.startsWith("/projects/");
  const solidHeader = isProjectPage && pastHero && !open;
  const headerColor = solidHeader ? "bg-paper text-ink" : open || (path === "/" && !pastHero) ? "text-ink" : isProjectPage && !pastHero ? "text-paper" : "text-paper mix-blend-difference";

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useLayoutEffect(() => {
    const updateScrolled = () => {
      setScrolled(window.scrollY > 16);
      const hero = document.querySelector("[data-header-blend-hero]");
      setPastHero(Boolean(hero && hero.getBoundingClientRect().bottom <= 0));
    };
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrolled);
    };
  }, [pathname]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 ${headerColor}`}>
        <nav className="grid grid-cols-2 items-start px-4 py-4 md:grid-cols-6 md:px-8 md:py-6" aria-label={text.nav}>
          <Link href={localizedHref(locale, "/")} className="block w-fit" aria-label={text.home} onClick={(event) => { if (path === "/" && window.scrollY > 0) { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } }}><StudioTegelMark className={`h-16 w-11 md:transition-[width,height] md:duration-200 md:ease-out ${scrolled ? "md:h-16 md:w-11" : "md:h-48 md:w-[132px]"}`} /></Link>
          {links.map((link) => <Link aria-current={isActive(link.path) ? "page" : undefined} className={`nav-text hidden justify-self-center hover:underline md:block ${isActive(link.path) ? "border-b border-current pb-1" : ""}`} href={link.href} key={link.path}>{link.label}</Link>)}
          <div className="flex items-start gap-5 justify-self-end md:gap-8">
            {/* Between md and lg the last column is too narrow for Instagram and DE/EN; Instagram is in the footer. */}
            <a className="nav-text hidden hover:underline lg:block" href="https://www.instagram.com/studio_tegel/" rel="noreferrer" target="_blank">Instagram</a>
            <LanguageSwitch locale={locale} path={path} />
            <button className="nav-text md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation">{open ? text.close : text.menu}</button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && <motion.div id="mobile-navigation" initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.35, ease: [0.2, 0.65, 0.2, 1] }} className="fixed inset-0 z-40 flex min-h-svh flex-col overflow-y-auto bg-paper px-4 pb-8 pt-24 text-ink">
          <div className="flex flex-col">{links.map((link, index) => {
            const active = isActive(link.path);
            const followsActiveItem = index > 0 && isActive(links[index - 1].path);
            return <Link aria-current={active ? "page" : undefined} onClick={() => setOpen(false)} className={`headline mobile-nav-item py-2 ${followsActiveItem ? "" : "border-t border-ink"} ${active ? "bg-ink" : ""}`} href={link.href} key={link.path} style={active ? { color: "var(--paper)" } : undefined}>{link.label}</Link>;
          })}</div>
          <div className="mt-auto flex items-end justify-between border-t border-ink pt-4"><p className="project-copy">{text.tagline}</p><div className="flex shrink-0 items-center gap-4"><a className="nav-text whitespace-nowrap underline underline-offset-4" href="mailto:team@studiotegel.de">{text.email}</a><a className="nav-text whitespace-nowrap underline underline-offset-4" href="https://www.instagram.com/studio_tegel/" rel="noreferrer" target="_blank">Instagram</a></div></div>
        </motion.div>}
      </AnimatePresence>
    </>
  );
}
