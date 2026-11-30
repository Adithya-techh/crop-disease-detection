import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, ChevronDown, Trash2 } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { TRANSLATIONS, type Language } from '../lib/i18n';
import { clearUserScans, getUserScans, type ScanRecord } from '../lib/storage';
import { ResultCard } from '../components/ResultCard';

interface HistoryPageProps {
  lang: Language;
}

export function HistoryPage({ lang }: HistoryPageProps) {
  const t = TRANSLATIONS[lang].history;
  const { user } = useAuth();
  const [scans, setScans] = useState<ScanRecord[]>(() => (user ? getUserScans(user.id) : []));
  const [openId, setOpenId] = useState<string | null>(null);

  const handleClear = () => {
    if (!user) return;
    clearUserScans(user.id);
    setScans([]);
    setOpenId(null);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold tracking-tight">{t.title}</h1>
        {scans.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-muted-foreground hover:bg-secondary hover:text-foreground cursor-pointer"
          >
            <Trash2 className="size-3.5" />
            <span>{t.clearAll}</span>
          </button>
        )}
      </div>

      {scans.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-border bg-card p-10 text-center">
          <p className="font-display text-lg font-semibold">{t.empty}</p>
          <p className="mt-1.5 text-sm text-muted-foreground">{t.emptySub}</p>
          <Link
            to="/scan"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-95"
          >
            <Camera className="size-4" />
            <span>{t.startFirst}</span>
          </Link>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {scans.map((item) => {
            const isOpen = openId === item.id;
            const title = item.result.healthy ? item.result.crop : item.result.disease;
            return (
              <li
                key={item.id}
                className="overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center gap-4 p-4 text-left cursor-pointer"
                >
                  <img
                    src={item.imageDataUrl}
                    alt={title}
                    className="size-16 shrink-0 rounded-xl object-cover bg-secondary"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display text-base font-bold">{title}</div>
                    <div className="mt-0.5 truncate text-xs text-muted-foreground">
                      {item.result.crop} · {new Date(item.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <ChevronDown
                    className={`size-5 shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-border p-4">
                    <ResultCard r={item.result} lang={item.language} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
