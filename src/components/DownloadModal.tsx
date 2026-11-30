import { useEffect, useState } from 'react';
import { Check, Download, Globe, Laptop, Smartphone, X } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../lib/i18n';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export function DownloadModal({ open, onClose, lang }: DownloadModalProps) {
  const t = TRANSLATIONS[lang].download;
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setInstalled(true);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handlePwaInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstalled(true);
        setDeferredPrompt(null);
      }
      return;
    }
    alert(
      'To install in your browser:\n• Chrome / Edge: Click the Install icon in the address bar (or Menu → Install Disease Detector)\n• Safari (iOS): Tap Share → Add to Home Screen'
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="download-dialog-title" className="font-display text-xl font-bold">
              {t.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="grid size-8 place-items-center rounded-full bg-secondary text-foreground hover:bg-accent cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {/* 1-Click PWA */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-secondary/70 p-4">
            <div className="flex items-start gap-3">
              <Globe className="mt-0.5 size-5 shrink-0 text-primary" />
              <div>
                <div className="text-sm font-semibold">{t.installBrowser}</div>
                <div className="text-xs text-muted-foreground">{t.installBrowserSub}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={handlePwaInstall}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-95 cursor-pointer"
            >
              {installed ? <Check className="size-3.5" /> : <Download className="size-3.5" />}
              {installed ? t.installed : t.installNow}
            </button>
          </div>

          {/* Windows EXE */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5">
            <div className="flex items-center gap-3">
              <Laptop className="size-5 shrink-0 text-primary" />
              <div>
                <div className="text-sm font-semibold">{t.windows}</div>
                <div className="text-xs text-muted-foreground">{t.windowsSub}</div>
              </div>
            </div>
            <a
              href="./downloads/DiseaseDetector-Windows-x64.exe"
              download="DiseaseDetector-Windows-x64.exe"
              className="shrink-0 rounded-full bg-secondary px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-accent"
            >
              {t.downloadExe}
            </a>
          </div>

          {/* Android */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5">
            <div className="flex items-center gap-3">
              <Smartphone className="size-5 shrink-0 text-primary" />
              <div>
                <div className="text-sm font-semibold">{t.android}</div>
                <div className="text-xs text-muted-foreground">{t.androidSub}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={handlePwaInstall}
              className="shrink-0 rounded-full bg-secondary px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-accent cursor-pointer"
            >
              {t.installNow}
            </button>
          </div>

          {/* iOS */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5">
            <div className="flex items-center gap-3">
              <Smartphone className="size-5 shrink-0 text-primary" />
              <div>
                <div className="text-sm font-semibold">{t.ios}</div>
                <div className="text-xs text-muted-foreground">{t.iosSub}</div>
              </div>
            </div>
            <a
              href="./downloads/DiseaseDetector.mobileconfig"
              download="DiseaseDetector.mobileconfig"
              className="shrink-0 rounded-full bg-secondary px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-accent"
            >
              {t.downloadProfile}
            </a>
          </div>

          {/* Linux */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5">
            <div className="flex items-center gap-3">
              <Laptop className="size-5 shrink-0 text-primary" />
              <div>
                <div className="text-sm font-semibold">{t.linux}</div>
                <div className="text-xs text-muted-foreground">{t.linuxSub}</div>
              </div>
            </div>
            <a
              href="./downloads/DiseaseDetector-Linux.sh"
              download="DiseaseDetector-Linux.sh"
              className="shrink-0 rounded-full bg-secondary px-3.5 py-2 text-xs font-semibold text-foreground hover:bg-accent"
            >
              {t.downloadSh}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
