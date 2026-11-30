import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { TRANSLATIONS, type Language } from '../lib/i18n';

interface AuthPageProps {
  lang: Language;
}

export function AuthPage({ lang }: AuthPageProps) {
  const t = TRANSLATIONS[lang].auth;
  const { user, signInWithEmail, signUpWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [googleOpen, setGoogleOpen] = useState(false);
  const [googleName, setGoogleName] = useState('Farmer Demo');
  const [googleEmail, setGoogleEmail] = useState('farmer.demo@gmail.com');

  useEffect(() => {
    if (user) {
      navigate('/scan', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res =
        mode === 'in'
          ? await signInWithEmail(email, password)
          : await signUpWithEmail(email, password);
      if (res.error === 'invalidCreds') {
        setError(t.invalidCreds);
      } else if (res.error === 'accountExists') {
        setError(t.accountExists);
      } else {
        navigate('/scan', { replace: true });
      }
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await signInWithGoogle({
        name: googleName,
        email: googleEmail,
      });
      setGoogleOpen(false);
      navigate('/scan', { replace: true });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <h1 className="font-display text-3xl font-bold">{t.welcome}</h1>
      <p className="mt-2 text-muted-foreground">{t.subtitle}</p>

      <button
        type="button"
        onClick={() => setGoogleOpen(true)}
        className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-google-border/40 bg-google px-4 text-sm font-semibold text-google-foreground shadow-xs transition-colors hover:bg-secondary cursor-pointer"
      >
        <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
          />
        </svg>
        <span>{t.continueGoogle}</span>
      </button>

      <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        <span>{t.or}</span>
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            {t.email}
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="farmer@example.com"
            className="h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm outline-none focus:border-primary"
          />
        </div>

        <div>
          <label htmlFor="pw" className="mb-1.5 block text-sm font-medium">
            {t.password}
          </label>
          <input
            id="pw"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            className="h-12 w-full rounded-xl border border-input bg-card px-3.5 text-sm outline-none focus:border-primary"
          />
        </div>

        {error && (
          <p className="rounded-xl bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="h-12 w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-95 disabled:opacity-60 cursor-pointer"
        >
          {mode === 'in' ? t.signIn : t.createAccount}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setError(null);
          setMode((m) => (m === 'in' ? 'up' : 'in'));
        }}
        className="mt-4 w-full text-center text-sm text-primary hover:underline cursor-pointer"
      >
        {mode === 'in' ? t.toSignUp : t.toSignIn}
      </button>

      {googleOpen && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="google-signin-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGoogleOpen(false);
          }}
        >
          <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-6 shadow-soft">
            <h2 id="google-signin-title" className="font-display text-xl font-bold">
              {t.googleModalTitle}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">{t.googleModalSub}</p>

            <form onSubmit={handleGoogleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label htmlFor="g-name" className="mb-1 block text-xs font-semibold">
                  {t.googleNameLabel}
                </label>
                <input
                  id="g-name"
                  type="text"
                  required
                  value={googleName}
                  onChange={(e) => setGoogleName(e.target.value)}
                  className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label htmlFor="g-email" className="mb-1 block text-xs font-semibold">
                  {t.googleEmailLabel}
                </label>
                <input
                  id="g-email"
                  type="email"
                  required
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setGoogleOpen(false)}
                  className="h-11 flex-1 rounded-xl border border-border bg-secondary text-xs font-semibold text-foreground hover:bg-accent cursor-pointer"
                >
                  {t.cancel}
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="h-11 flex-2 rounded-xl bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-95 cursor-pointer"
                >
                  {t.googleContinueBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
