import { Link } from 'react-router-dom';
import { Camera, Download, Pill, Sprout, Volume2 } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../lib/i18n';

interface HomePageProps {
  lang: Language;
  onOpenDownload: () => void;
}

export function HomePage({ lang, onOpenDownload }: HomePageProps) {
  const t = TRANSLATIONS[lang].home;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to="/scan"
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-95"
            >
              <Camera className="size-4" />
              <span>{t.startScan}</span>
            </Link>

            <button
              type="button"
              onClick={onOpenDownload}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-card px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary cursor-pointer"
            >
              <Download className="size-4 text-primary" />
              <span>{t.downloadApp}</span>
            </button>
          </div>
        </div>

        <div>
          <img
            src="./assets/hero-scan.jpg"
            alt={t.heroAlt}
            width={1280}
            height={960}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-border bg-card p-6">
          <Sprout className="size-6 text-primary" />
          <h2 className="mt-4 font-display text-base font-bold">{t.features.anyCropTitle}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.features.anyCropDesc}</p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <Pill className="size-6 text-primary" />
          <h2 className="mt-4 font-display text-base font-bold">{t.features.treatmentTitle}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {t.features.treatmentDesc}
          </p>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6">
          <Volume2 className="size-6 text-primary" />
          <h2 className="mt-4 font-display text-base font-bold">{t.features.listenTitle}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.features.listenDesc}</p>
        </div>
      </section>
    </main>
  );
}
