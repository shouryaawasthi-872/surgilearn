import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BodySystemsPage from './pages/BodySystemsPage';
import BodySystemDetailPage from './pages/BodySystemDetailPage';
import DiseaseDetailPage from './pages/DiseaseDetailPage';
import SurgeryDetailPage from './pages/SurgeryDetailPage';
import InstrumentLibraryPage from './pages/InstrumentLibraryPage';
import InstrumentDetailPage from './pages/InstrumentDetailPage';
import StudyPlanPage from './pages/StudyPlanPage';
import SimulatorPage from './pages/SimulatorPage';
import DashboardPage from './pages/DashboardPage';
import Explorer3DPage from './pages/Explorer3DPage';
import AdminPage from './pages/AdminPage';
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
          <Route path="/body-systems" element={<BodySystemsPage />} />
          <Route path="/body-systems/:slug" element={<BodySystemDetailPage />} />
          <Route path="/diseases/:slug" element={<DiseaseDetailPage />} />
          <Route path="/surgeries/:slug" element={<SurgeryDetailPage />} />
          <Route path="/instruments" element={<InstrumentLibraryPage />} />
          <Route path="/instruments/:slug" element={<InstrumentDetailPage />} />
          <Route path="/study-plan" element={<StudyPlanPage />} />
          <Route path="/simulator" element={<SimulatorPage />} />
          <Route path="/explore-3d" element={<Explorer3DPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
