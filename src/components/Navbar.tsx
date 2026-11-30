import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Leaf, LogOut } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../lib/i18n';
import { useAuth } from '../lib/auth';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenDownload: () => void;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'te', label: 'తెలుగు' },
];

export function Navbar({ lang, onChangeLang, onOpenDownload }: NavbarProps) {
  const t = TRANSLATIONS[lang];
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = () => {
    navigate('/', { replace: true });
    queueMicrotask(() => signOut());
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <Link to="/" className="mr-auto flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Leaf className="size-5" />
          </span>
          <span>{t.brand}</span>
        </Link>

        {user && (
          <nav className="flex items-center gap-1" aria-label="App navigation">
            <Link
              to="/scan"
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                location.pathname === '/scan'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {t.nav.scan}
            </Link>
            <Link
              to="/history"
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                location.pathname === '/history'
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              }`}
            >
              {t.nav.history}
            </Link>
          </nav>
        )}

        <div
          className="flex items-center rounded-full bg-secondary p-1"
          role="group"
          aria-label="Language"
        >
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onChangeLang(item.code)}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                lang === item.code
                  ? 'bg-card text-foreground shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenDownload}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary cursor-pointer"
          aria-label={t.nav.download}
          title={t.nav.download}
        >
          <Download className="size-3.5 text-primary" />
          <span className="hidden sm:inline">{t.nav.download}</span>
        </button>

        {user ? (
          <div className="flex items-center gap-2">
            <span className="hidden md:inline-block max-w-[130px] truncate text-xs font-medium text-muted-foreground">
              {user.name}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              aria-label={t.nav.signOut}
              title={t.nav.signOut}
              className="grid size-9 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary cursor-pointer"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        ) : (
          <Link
            to="/auth"
            className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-95"
          >
            {t.nav.signIn}
          </Link>
        )}
      </div>
    </header>
  );
}
