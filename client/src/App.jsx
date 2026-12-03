import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import useAuthStore from './store/useAuthStore';
import useThemeStore from './store/useThemeStore';

function ComingSoon({ title, phase }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8">
      <h1 className="text-2xl font-bold mb-2">{title}</h1>
      <p className="text-slate-600 dark:text-slate-400 text-sm">
        This module is scheduled for {phase}.
      </p>
    </div>
  );
}

export default function App() {
  const loadUser = useAuthStore((s) => s.loadUser);
  const initTheme = useThemeStore((s) => s.initTheme);

  useEffect(() => {
    initTheme();
    loadUser();
  }, [initTheme, loadUser]);

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/body-systems"
            element={<ComingSoon title="Body Systems" phase="Phase 2: Browse & Study" />}
          />
          <Route
            path="/instruments"
            element={<ComingSoon title="Instrument Library" phase="Phase 2: Browse & Study" />}
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <ComingSoon title="Progress Dashboard" phase="Phase 5: Progress Tracking" />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
