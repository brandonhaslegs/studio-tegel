import Link from "next/link";

// The static host serves this one 404 page for every missing address, German or English,
// so it speaks both.
export default function NotFound() {
  return <main className="grid min-h-svh place-items-center bg-ink px-6 pb-6 pt-24 text-paper md:pt-[232px]">
    <div>
      <p className="nav-text mb-7">404 / Nicht gefunden · <span lang="en">Not found</span></p>
      <h1 className="headline max-w-[12ch]">Diesen Raum gibt es nicht.</h1>
      <p className="project-copy mt-6" lang="en">This room isn’t here.</p>
      <div className="mt-10 flex gap-6">
        <Link className="nav-text underline underline-offset-4" href="/">Zur Startseite</Link>
        <Link className="nav-text underline underline-offset-4" href="/en" hrefLang="en" lang="en">Home in English</Link>
      </div>
    </div>
  </main>;
}
