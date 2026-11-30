import { useRef, useState, type ChangeEvent } from 'react';
import { Camera, ImageUp, RotateCcw, Sparkles } from 'lucide-react';
import { useAuth } from '../lib/auth';
import { detectCropDisease, resizeImageForScan } from '../lib/detector';
import { TRANSLATIONS, type Language } from '../lib/i18n';
import { saveScanRecord, type DetectionResult } from '../lib/storage';
import { ResultCard } from '../components/ResultCard';

interface ScanPageProps {
  lang: Language;
}

export function ScanPage({ lang }: ScanPageProps) {
  const t = TRANSLATIONS[lang].scan;
  const { user } = useAuth();

  const cameraInputRef = useRef<HTMLInputElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [thumbUrl, setThumbUrl] = useState<string | null>(null);
  const [stats, setStats] = useState<Awaited<ReturnType<typeof resizeImageForScan>>['stats'] | null>(
    null
  );
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError(null);
    setResult(null);
    try {
      const processed = await resizeImageForScan(file);
      setPreviewUrl(processed.previewDataUrl);
      setThumbUrl(processed.thumbDataUrl);
      setStats(processed.stats);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to read photo');
    }
  };

  const handleDetect = async () => {
    if (!previewUrl || !stats || !user) return;
    setAnalyzing(true);
    setError(null);
    try {
      const detection = await detectCropDisease(previewUrl, stats, lang);
      setResult(detection);
      saveScanRecord({
        id: `scan_${Date.now()}`,
        userId: user.id,
        imageDataUrl: thumbUrl || previewUrl,
        language: lang,
        result: detection,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Detection failed');
    } finally {
      setAnalyzing(false);
    }
  };

  const resetScan = () => {
    setPreviewUrl(null);
    setThumbUrl(null);
    setStats(null);
    setResult(null);
    setError(null);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold tracking-tight">{t.title}</h1>
      <p className="mt-2 text-muted-foreground">{t.subtitle}</p>

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={handleFile}
      />
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleFile}
      />

      {!previewUrl ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-3 rounded-3xl bg-primary p-10 text-primary-foreground shadow-soft transition-opacity hover:opacity-95 cursor-pointer"
          >
            <Camera className="size-10" />
            <span className="font-display text-lg font-semibold">{t.takePhoto}</span>
          </button>

          <button
            type="button"
            onClick={() => uploadInputRef.current?.click()}
            className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-border bg-card p-10 text-foreground transition-colors hover:bg-secondary cursor-pointer"
          >
            <ImageUp className="size-10 text-primary" />
            <span className="font-display text-lg font-semibold">{t.uploadPhoto}</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-secondary">
            <img
              src={previewUrl}
              alt="Selected plant leaf"
              className="max-h-[420px] w-full object-contain"
            />
            {analyzing && <div className="scan-line" aria-hidden="true" />}
          </div>

          {error && (
            <p className="rounded-2xl bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          {!result ? (
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={analyzing}
                onClick={handleDetect}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition-opacity hover:opacity-95 disabled:opacity-70 cursor-pointer"
              >
                <Sparkles className="size-4" />
                <span>{analyzing ? t.checkingBtn : t.detectBtn}</span>
              </button>

              <button
                type="button"
                disabled={analyzing}
                onClick={resetScan}
                aria-label={t.newScan}
                className="grid size-12 place-items-center rounded-full border border-border bg-card text-foreground hover:bg-secondary cursor-pointer"
              >
                <RotateCcw className="size-4" />
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <ResultCard r={result} lang={lang} />
              <button
                type="button"
                onClick={resetScan}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-card text-sm font-semibold text-foreground hover:bg-secondary cursor-pointer"
              >
                <RotateCcw className="size-4" />
                <span>{t.newScan}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
