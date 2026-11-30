import { Mail, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import type { LegalDoc } from "@/content/legal";
import { CONTACT, socialLinks, type Dict, type Locale } from "@/content/site";
import { IsoBox } from "./box";
import { ShopButton } from "./chrome";
import { ContactForm } from "./contact-form";

const d = (i: number, step = 90) => ({ ["--d" as string]: `${i * step}ms` });

export function PageHero({ kicker, title, lead, children }: { kicker: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-blue-light">
      <div aria-hidden className="iso-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_80%_at_80%_30%,black,transparent)]" />
      <IsoBox tone="orange" className="float pointer-events-none absolute end-[8%] top-12 hidden w-24 md:block" style={{ ["--r" as string]: "-8deg" }} />
      <IsoBox tone="teal" className="float pointer-events-none absolute bottom-6 end-[20%] hidden w-14 opacity-80 md:block" style={{ ["--r" as string]: "10deg", animationDelay: "-2s" }} />
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-14 md:px-8 lg:pb-20 lg:pt-20">
        <p className="inline-flex animate-[rise_.6s_ease-out_both] items-center gap-2 text-sm font-extrabold text-orange-dark">
          <span aria-hidden className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-orange" />
          {kicker}
        </p>
        <h1 className="heading mt-4 max-w-3xl animate-[rise_.8s_.1s_cubic-bezier(.2,.75,.1,1)_both] text-[clamp(2.4rem,5.6vw,4rem)] text-teal">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl animate-[rise_.8s_.25s_ease-out_both] text-xl leading-relaxed text-ink-soft">{lead}</p>}
        {children && <div className="mt-8 animate-[rise_.8s_.4s_ease-out_both]">{children}</div>}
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
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1fr_1fr] lg:py-24">
        <div className="space-y-5 text-xl leading-loose text-ink-soft">
          {a.body.map((p, i) => (
            <p key={i} data-reveal style={d(i)}>
              {p}
            </p>
          ))}
        </div>
        <div>
          <h2 data-reveal className="heading text-3xl text-teal">
            {a.valuesTitle}
          </h2>
          <ul className="mt-6 space-y-4">
            {a.values.map((v, i) => (
              <li key={v.title} data-reveal style={d(i + 1)} className="flex items-start gap-4 rounded-3xl border border-blue-light bg-white p-5 shadow-card">
                <IsoBox tone={(["teal", "orange", "sand"] as const)[i % 3]} className="w-12 shrink-0" />
                <span>
                  <span className="block text-xl font-extrabold text-teal">{v.title}</span>
                  <span className="mt-1 block text-lg text-ink-soft">{v.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function ContactContent({ t, lang }: { t: Dict; lang: Locale }) {
  const c = t.contact;
  const socials = socialLinks(lang);
  const card = "flex items-center gap-4 rounded-3xl border border-blue-light bg-white p-5 shadow-card transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-orange-light";
  return (
    <>
      <PageHero kicker={c.kicker} title={c.title} lead={c.lead} />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-20">
        <div className="space-y-4">
          <a data-reveal href={`mailto:${CONTACT.email}`} className={card}>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-light/60 text-teal">
              <Mail className="h-6 w-6" aria-hidden />
            </span>
            <span>
              <span className="block text-sm font-bold text-ink-soft">{c.email}</span>
              <span className="block text-lg font-extrabold text-teal" dir="ltr">
                {CONTACT.email}
              </span>
            </span>
          </a>
          {CONTACT.phone && (
            <a data-reveal style={d(1)} href={`tel:+${CONTACT.phone}`} className={card}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-light/60 text-teal">
                <Phone className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink-soft">{c.phone}</span>
                <span className="block text-lg font-extrabold text-teal" dir="ltr">
                  +{CONTACT.phone}
                </span>
              </span>
            </a>
          )}
          {CONTACT.whatsapp && (
            <a data-reveal style={d(2)} href={`https://wa.me/${CONTACT.whatsapp}`} rel="noopener" className={card}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange text-ink">
                <MessageCircle className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink-soft">{c.whatsapp}</span>
                <span className="block text-lg font-extrabold text-teal">{c.whatsappCta}</span>
              </span>
            </a>
          )}
          {socials.length > 0 && (
            <div data-reveal style={d(3)} className="pt-4">
              <p className="mb-3 text-sm font-extrabold text-orange-dark">{c.social}</p>
              <ul className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <li key={s.key}>
                    <a href={s.url} rel="noopener" className="inline-flex rounded-full border border-blue-light bg-white px-4 py-2 font-bold text-teal hover:border-orange">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <IsoBox tone="orange" className="float mx-auto mt-10 hidden w-32 lg:block" style={{ ["--r" as string]: "-6deg" }} />
        </div>
        <div data-reveal style={d(1)} className="rounded-[2rem] border border-blue-light bg-white p-6 shadow-lift sm:p-8">
          <h2 className="heading text-3xl text-teal">{c.formTitle}</h2>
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
          <ul className="sticky top-28 space-y-1 border-s-2 border-blue-light">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ms-0.5 block border-s-2 border-transparent py-1.5 ps-4 font-bold text-ink-soft hover:border-orange hover:text-teal">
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
