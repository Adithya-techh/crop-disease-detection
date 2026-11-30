import { useEffect, useState } from 'react';
import { CheckCircle2, ShieldCheck, Square, TriangleAlert, Volume2 } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../lib/i18n';
import type { DetectionResult } from '../lib/storage';

interface ResultCardProps {
  r: DetectionResult;
  lang: Language;
}

const SPEECH_LANG: Record<Language, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  te: 'te-IN',
};

export function ResultCard({ r, lang }: ResultCardProps) {
  const t = TRANSLATIONS[lang].result;
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!r.is_plant) {
    return (
      <div className="rounded-3xl border border-warning/50 bg-warning/15 p-5 text-sm font-medium text-foreground">
        <div className="flex items-center gap-2.5">
          <TriangleAlert className="size-5 shrink-0 text-warning" />
          <span>{t.notPlant}</span>
        </div>
      </div>
    );
  }

  const toggleSpeech = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const parts = [
      `${t.cropPrefix}: ${r.crop}.`,
      r.healthy ? t.healthyTitle : r.disease,
      `${t.cause}: ${r.cause}`,
      !r.healthy && r.pesticide ? `${t.pesticide}: ${r.pesticide}.` : '',
      !r.healthy && r.dosage ? `${t.dosage}: ${r.dosage}.` : '',
      r.organic_remedies.length ? `${t.organic}: ${r.organic_remedies.join('. ')}.` : '',
      r.prevention.length ? `${t.prevention}: ${r.prevention.join('. ')}.` : '',
    ].filter(Boolean);

    const utterance = new SpeechSynthesisUtterance(parts.join(' '));
    utterance.lang = SPEECH_LANG[lang];
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const confidence = Math.max(0, Math.min(100, Math.round(r.confidence)));

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {t.cropPrefix}: <span className="font-semibold text-foreground">{r.crop}</span>
            </p>
            <h2 className="mt-1.5 flex items-center gap-2.5 font-display text-2xl font-bold">
              {r.healthy ? (
                <>
                  <CheckCircle2 className="size-6 shrink-0 text-primary" />
                  <span>{t.healthyTitle}</span>
                </>
              ) : (
                <>
                  <TriangleAlert className="size-6 shrink-0 text-destructive" />
                  <span>{r.disease}</span>
                </>
              )}
            </h2>
            {!r.healthy && r.scientific_name && (
              <p className="mt-1 text-sm italic text-muted-foreground">{r.scientific_name}</p>
            )}
          </div>

          <button
            type="button"
            onClick={toggleSpeech}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent cursor-pointer"
          >
            {speaking ? <Square className="size-4 fill-current" /> : <Volume2 className="size-4 text-primary" />}
            <span>{speaking ? t.stop : t.readAloud}</span>
          </button>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>{t.confidence}</span>
            <span className="text-foreground">{confidence}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${confidence}%` }}
            />
          </div>
          {confidence < 70 && (
            <p className="mt-3 rounded-xl bg-warning/15 px-3 py-2 text-xs font-medium text-foreground">
              {t.lowConfidence}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-secondary/60 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.cause}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">{r.cause}</p>
        </div>

        <div className="rounded-2xl bg-secondary/60 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.symptoms}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">{r.symptoms}</p>
        </div>

        {!r.healthy && r.pesticide && (
          <div className="rounded-2xl bg-secondary/60 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.pesticide}</h3>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-foreground">{r.pesticide}</p>
          </div>
        )}

        {!r.healthy && r.dosage && (
          <div className="rounded-2xl bg-secondary/60 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.dosage}</h3>
            <p className="mt-1.5 text-sm font-semibold leading-relaxed text-foreground">{r.dosage}</p>
          </div>
        )}

        {r.organic_remedies.length > 0 && (
          <div className="rounded-2xl bg-secondary/60 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.organic}</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-foreground">
              {r.organic_remedies.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {r.prevention.length > 0 && (
          <div className="rounded-2xl bg-secondary/60 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{t.prevention}</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm text-foreground">
              {r.prevention.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {!r.healthy && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary" />
          <span>{t.safetyNote}</span>
        </div>
      )}
    </div>
  );
}
