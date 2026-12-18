import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Clock, Phone, Wrench, Youtube } from 'lucide-react';
import Hero from '@/components/Hero';
import ServicesGrid from '@/components/ServicesGrid';
// import BrandsMarquee from '@/components/BrandsMarquee'; // tillfälligt dold — komponent kvar för senare
import JordsackSection from '@/components/JordsackSection';
import FacebookFeed from '@/components/FacebookFeed';
import { openingHours, temporaryHours, workshopHours } from '@/lib/openingHours';

export const metadata: Metadata = {
  title: 'Lanthandel i Fjärås sedan 1925 — Fjärås Lantmanna',
  description:
    'Fjärås Lantmanna — lanthandel i Fjärås utanför Kungsbacka. Foder, trädgård, arbetskläder, gasol och Plantjord 50 (17,90 kr/säck). Personlig service i över 100 år.',
  keywords: [
    'lanthandel Fjärås',
    'Fjärås Lantmanna',
    'Kungsbacka lantmanna',
    'foder Kungsbacka',
    'trädgård Fjärås',
    'arbetskläder Kungsbacka',
    'gasol Fjärås',
    'Plantjord 50',
    'jordsäckar Kungsbacka',
    'verkstad gräsklippare Kungsbacka',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Lanthandel i Fjärås sedan 1925 — Fjärås Lantmanna',
    description:
      'Foder, trädgård, arbetskläder, gasol och jordsäckar i Fjärås utanför Kungsbacka. Personlig service i över 100 år.',
    url: 'https://lantmanna.nu/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lanthandel i Fjärås sedan 1925 — Fjärås Lantmanna',
    description:
      'Foder, trädgård, arbetskläder, gasol och jordsäckar — personlig service i över 100 år.',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <JordsackSection />
      <ServicesGrid />
      {/* <BrandsMarquee /> — tillfälligt dold på begäran, koden behålls */}
      <FacebookFeed />

      {/* Verkstad på gården */}
      <section className="bg-cream py-20">
        <div className="container grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border/60 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&w=1400&q=80"
              alt="Verkstad i lantbutik — service av maskiner och redskap"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              <Wrench className="h-3.5 w-3.5" aria-hidden />
              Verkstad på gården
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-primary md:text-5xl">
              Vi har en verkstad på gården
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/80">
              Vi servar och lagar små maskiner — från motorsågen till åkgräsklipparen. Lämna in
              det som strular, så fixar vi det och avslutar affären i butikens kassa.
            </p>
            <ul className="mt-6 grid gap-2 text-sm text-foreground/75 sm:grid-cols-2">
              <li className="rounded-lg bg-white/60 px-3 py-2 ring-1 ring-border/60">
                ✦ Åkgräsklippare
              </li>
              <li className="rounded-lg bg-white/60 px-3 py-2 ring-1 ring-border/60">
                ✦ Motorsågar & röjsågar
              </li>
              <li className="rounded-lg bg-white/60 px-3 py-2 ring-1 ring-border/60">
                ✦ Gräsklippare & trimmer
              </li>
              <li className="rounded-lg bg-white/60 px-3 py-2 ring-1 ring-border/60">
                ✦ Service, slipning & reservdelar
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="tel:+46300563256"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Hör av dig
                <Phone className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="https://www.youtube.com/@grasklipparmannen69"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/60 px-5 py-2.5 text-sm font-medium text-foreground/75 transition hover:border-foreground/30 hover:text-foreground"
              >
                <Youtube className="h-4 w-4 text-[#FF0000]/80" aria-hidden />
                Se och följ oss på YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA — Kom förbi */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="container grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">Kom förbi</h2>
            <p className="mt-4 max-w-lg text-primary-foreground/85">
              Vi finns i Fjärås, några minuter från E6. Kika in, titta på hyllorna och fråga efter
              det du behöver — vi hjälper gärna till.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/kontakt#karta"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-primary transition hover:bg-white"
              >
                <MapPin className="h-4 w-4" aria-hidden />
                Vägbeskrivning
              </Link>
              <Link
                href="/kontakt"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/70 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Kontakta oss
              </Link>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-foreground shadow-lg">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-primary">
              <Clock className="h-5 w-5" aria-hidden />
              Öppettider
            </h3>
            {temporaryHours && (
              <div
                className="mt-4 rounded-xl border-2 border-red-700/70 bg-red-700 px-4 py-4 text-white shadow-md"
                role="note"
                aria-label="Avvikande öppettider"
              >
                <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide">
                  <span aria-hidden>🎄</span>
                  {temporaryHours.title} — {temporaryHours.period}
                </p>
                <dl className="mt-3 space-y-1.5 text-sm">
                  {temporaryHours.days.map((d) => (
                    <div
                      key={d.label}
                      className="flex justify-between gap-6 border-b border-white/15 pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <dt>{d.label}</dt>
                      <dd className="text-right font-semibold">{d.hours}</dd>
                    </div>
                  ))}
                </dl>
                {temporaryHours.note && (
                  <p className="mt-3 text-xs text-white/80">{temporaryHours.note}</p>
                )}
              </div>
            )}
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-foreground/50">
              Butik
            </p>
            <dl className="mt-2 space-y-2 text-sm">
              <div className="flex justify-between gap-6 border-b border-border/60 pb-2">
                <dt>Måndag–Fredag</dt>
                <dd className="font-medium">{openingHours.mondayToFriday}</dd>
              </div>
              <div className="flex justify-between gap-6 border-b border-border/60 pb-2">
                <dt>Lördag</dt>
                <dd className="font-medium">{openingHours.saturday}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt>Söndag</dt>
                <dd className="font-medium">{openingHours.sunday}</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-foreground/50">
              Verkstad
            </p>
            <dl className="mt-2 space-y-2 text-sm">
              <div className="flex justify-between gap-6">
                <dt>Måndag–Fredag</dt>
                <dd className="font-medium">{workshopHours.mondayToFriday}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
