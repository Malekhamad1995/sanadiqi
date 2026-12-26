import { Mail, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import type { LegalDoc } from "@/content/legal";
import { CONTACT, socialLinks, type Dict, type Locale } from "@/content/site";
import { KraftBox } from "./box";
import { ShopButton } from "./chrome";
import { ContactForm } from "./contact-form";
import { LogoStory } from "./logo-story";
import { Mark } from "./logo";

const d = (i: number, step = 90) => ({ ["--d" as string]: `${i * step}ms` });

/** Inner pages open like the guidelines' cover: green, with the oversized symbol cropped at the edge. */
export function PageHero({ kicker, title, lead, children }: { kicker: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="on-green relative overflow-hidden bg-green text-cream">
      <Mark className="pointer-events-none absolute end-[-22%] top-[-18%] w-[min(900px,150vw)] opacity-[0.075] [--logo-main:#fff] [--logo-orbit:#fff] lg:end-[-8%]" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-16 md:px-8 lg:pb-24 lg:pt-24">
        <p className="kicker animate-[rise_.6s_ease-out_both]">{kicker}</p>
        <h1 className="heading mt-4 max-w-3xl animate-[rise_.8s_.1s_cubic-bezier(.2,.75,.1,1)_both] text-[clamp(2.4rem,5.6vw,4rem)] text-white">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl animate-[rise_.8s_.25s_ease-out_both] text-xl leading-relaxed text-mist">{lead}</p>}
        {children && <div className="mt-9 animate-[rise_.8s_.4s_ease-out_both]">{children}</div>}
      </div>
    </section>
  );
}

export function AboutContent({ t, lang }: { t: Dict; lang: Locale }) {
  const a = t.about;
  return (
    <>
      <PageHero kicker={a.kicker} title={a.title} lead={a.lead}>
        <ShopButton t={t} lang={lang} size="lg" />
      </PageHero>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-2 lg:py-28">
        <div className="space-y-6 text-[clamp(1.25rem,2vw,1.5rem)] leading-loose text-ink">
          {a.body.map((p, i) => (
            <p key={i} data-reveal style={d(i)}>
              {p}
            </p>
          ))}
        </div>
        {/* the packaging panel (guidelines page 14) */}
        <div data-reveal style={d(1)} className="flex items-end justify-center gap-[5%] rounded-3xl bg-sand px-[7%] pb-10 pt-12">
          <KraftBox print="full" shadow className="w-[58%]" />
          <KraftBox print="full" shadow className="w-[35%]" />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="on-green relative grid items-center gap-10 overflow-hidden rounded-3xl bg-green p-8 text-cream md:p-12 lg:grid-cols-[230px_1fr]">
          <Mark tone="reverse" className="w-44 lg:w-full" />
          <div>
            <h2 className="sr-only">{a.valuesTitle}</h2>
            <ul className="grid gap-8 md:grid-cols-3">
              {a.values.map((v) => (
                <li key={v.title}>
                  <h3 className="text-2xl font-bold text-white">{v.title}</h3>
                  <span aria-hidden className="mt-3 block h-[3px] w-8 bg-orange" />
                  <p className="mt-4 text-lg leading-relaxed text-mist">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <LogoStory t={t} />
    </>
  );
}

export function ContactContent({ t, lang }: { t: Dict; lang: Locale }) {
  const c = t.contact;
  const socials = socialLinks(lang);
  const card = "flex items-center gap-4 rounded-3xl bg-surface dark:ring-1 dark:ring-line p-5 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lift";
  return (
    <>
      <PageHero kicker={c.kicker} title={c.title} lead={c.lead} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <div className="space-y-4">
          <a data-reveal href={`mailto:${CONTACT.email}`} className={card}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green text-white dark:bg-forest">
              <Mail className="h-6 w-6" aria-hidden />
            </span>
            <span>
              <span className="block font-semibold text-soft">{c.email}</span>
              <span className="block text-lg font-bold text-title" dir="ltr">
                {CONTACT.email}
              </span>
            </span>
          </a>
          {CONTACT.phone && (
            <a data-reveal style={d(1)} href={`tel:+${CONTACT.phone}`} className={card}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green text-white dark:bg-forest">
                <Phone className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block font-semibold text-soft">{c.phone}</span>
                <span className="block text-lg font-bold text-title" dir="ltr">
                  +{CONTACT.phone}
                </span>
              </span>
            </a>
          )}
          {CONTACT.whatsapp && (
            <a data-reveal style={d(2)} href={`https://wa.me/${CONTACT.whatsapp}`} rel="noopener" className={card}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange text-white">
                <MessageCircle className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block font-semibold text-soft">{c.whatsapp}</span>
                <span className="block text-lg font-bold text-title">{c.whatsappCta}</span>
              </span>
            </a>
          )}
          {socials.length > 0 && (
            <div data-reveal style={d(3)} className="pt-4">
              <p className="mb-3 font-bold text-title">{c.social}</p>
              <ul className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.key}>
                    <a href={s.url} rel="noopener" className="inline-flex rounded-full bg-surface dark:ring-1 dark:ring-line px-4 py-2 font-bold text-title hover:text-orange">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div data-reveal style={d(2)} className="hidden justify-center rounded-3xl bg-sand px-10 pb-9 pt-10 lg:flex">
            <KraftBox print="full" shadow className="w-52" />
          </div>
        </div>
        <div data-reveal style={d(1)} className="rounded-3xl bg-surface dark:ring-1 dark:ring-line p-6 shadow-lift sm:p-8">
          <h2 className="heading text-3xl text-title">{c.formTitle}</h2>
          <ContactForm t={t} lang={lang} />
        </div>
      </section>
    </>
  );
}

export function LegalContent({ t, doc }: { t: Dict; doc: LegalDoc }) {
  return (
    <>
      <PageHero kicker={`${t.legal.updated}: ${t.legal.date}`} title={doc.title} lead={doc.lead} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[240px_1fr] lg:py-20">
        <nav aria-label={doc.title} className="hidden lg:block">
          <ul className="sticky top-28 space-y-1 border-s-2 border-line">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ms-0.5 block border-s-2 border-transparent py-1.5 ps-4 font-semibold text-soft transition-colors hover:border-orange hover:text-title">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <article className="prose-sq max-w-3xl">
          {doc.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id}>{s.title}</h2>
              {s.paras?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((li, i) => (
                    <li key={i}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </section>
    </>
  );
}
