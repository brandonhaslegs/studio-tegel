"use client";

import { Footer } from "@/components/footer";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import type { Localized } from "@/lib/i18n";
import { useLocale } from "@/lib/use-locale";

const copy: Localized<{ title: string; intro: string; email: string; formLabel: string; formTitle: string; name: string; emailField: string; message: string; send: string; sendNote: string }> = {
  de: {
    title: "Lass uns ins Gespräch kommen.",
    intro: "Du möchtest ein Bauprojekt mit uns umsetzen, einen Workshop buchen oder dich in unserer Werkstatt mit einmieten? Dann schreib uns oder fülle das Formular aus. Wir freuen uns auf dich.",
    email: "E-Mail",
    formLabel: "Kontaktformular",
    formTitle: "Erzähl uns von deinem Vorhaben.",
    name: "Name",
    emailField: "E-Mail-Adresse",
    message: "Nachricht",
    send: "Senden",
    sendNote: "Mit dem Senden öffnet sich dein E-Mail-Programm.",
  },
  en: {
    title: "Let's talk.",
    intro: "Want to build a project with us, book a workshop or rent space in our workshop? Write to us or fill in the form. We look forward to hearing from you.",
    email: "Email",
    formLabel: "Contact form",
    formTitle: "Tell us about your project.",
    name: "Name",
    emailField: "Email address",
    message: "Message",
    send: "Send",
    sendNote: "Sending opens your email app.",
  },
};

export function ContactPage() {
  const locale = useLocale();
  const text = copy[locale];
  return (
    <main>
      <PageIntro compact title={text.title}>
        {text.intro}
      </PageIntro>

      <section className="page-grid bg-ink py-24 text-paper md:py-40">
        <Reveal className="col-span-12 md:col-span-7 md:col-start-4">
          <p className="nav-text mb-6">{text.email}</p>
          <a className="headline contact-email whitespace-nowrap underline decoration-paper underline-offset-[0.15em]" href="mailto:team@studiotegel.de">team@studiotegel.de</a>
        </Reveal>
      </section>

      <section className="page-grid bg-paper py-24 md:py-40">
        <Reveal className="col-span-12 md:col-span-7 md:col-start-4">
          <p className="nav-text mb-7">{text.formLabel}</p>
          <h2 className="headline max-w-3xl">{text.formTitle}</h2>

          <form action="mailto:team@studiotegel.de" className="mt-16 grid gap-8 md:grid-cols-2" encType="text/plain" method="post">
            <div>
              <label className="nav-text mb-3 block" htmlFor="name">{text.name}</label>
              <input className="project-copy w-full border-b border-ink bg-transparent py-3 outline-none" id="name" name={text.name} required type="text" />
            </div>
            <div>
              <label className="nav-text mb-3 block" htmlFor="email">{text.emailField}</label>
              <input className="project-copy w-full border-b border-ink bg-transparent py-3 outline-none" id="email" name={text.emailField} required type="email" />
            </div>
            <div className="md:col-span-2">
              <label className="nav-text mb-3 block" htmlFor="message">{text.message}</label>
              <textarea className="project-copy min-h-36 w-full resize-y border-b border-ink bg-transparent py-3 outline-none" id="message" name={text.message} required />
            </div>
            <div className="md:col-span-2">
              <button className="nav-text border-b border-ink pb-1 hover:underline" type="submit">{text.send}</button>
              <p className="project-copy mt-4">{text.sendNote}</p>
            </div>
          </form>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
