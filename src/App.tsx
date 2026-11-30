import { useEffect, useState, type ReactNode } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/auth';
import { getStoredLanguage, LANGUAGE_STORAGE_KEY, TRANSLATIONS, type Language } from './lib/i18n';
import { Navbar } from './components/Navbar';
import { DownloadModal } from './components/DownloadModal';
import { HomePage } from './pages/HomePage';
import { AuthPage } from './pages/AuthPage';
import { ScanPage } from './pages/ScanPage';
import { HistoryPage } from './pages/HistoryPage';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}

function AppShell() {
  const [lang, setLang] = useState<Language>(getStoredLanguage);
  const [downloadOpen, setDownloadOpen] = useState(false);
  const location = useLocation();

  const handleLanguageChange = (next: Language) => {
    setLang(next);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  };

  useEffect(() => {
    const t = TRANSLATIONS[lang];
    if (location.pathname === '/auth') {
      document.title = `${t.nav.signIn} — ${t.brand}`;
    } else {
      document.title = `${t.brand} — AI crop disease detection for farmers`;
    }
  }, [lang, location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        lang={lang}
        onChangeLang={handleLanguageChange}
        onOpenDownload={() => setDownloadOpen(true)}
      />

      <Routes>
        <Route
          path="/"
          element={<HomePage lang={lang} onOpenDownload={() => setDownloadOpen(true)} />}
        />
        <Route path="/auth" element={<AuthPage lang={lang} />} />
        <Route
          path="/scan"
          element={
            <ProtectedRoute>
              <ScanPage lang={lang} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <HistoryPage lang={lang} />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <DownloadModal open={downloadOpen} onClose={() => setDownloadOpen(false)} lang={lang} />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </AuthProvider>
  );
}
