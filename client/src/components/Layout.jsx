import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  ClipboardList,
  Home,
  LogOut,
  Menu,
  Moon,
  ShieldAlert,
  Stethoscope,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import useThemeStore from '../store/useThemeStore';

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/body-systems', label: 'Body Systems', icon: Activity },
  { to: '/instruments', label: 'Instrument Library', icon: Wrench },
  { to: '/dashboard', label: 'My Progress', icon: ClipboardList, protected: true },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { isDark, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 h-16 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" className="flex items-center gap-2.5 font-bold text-xl text-medical-600 dark:text-medical-500">
            <div className="w-9 h-9 rounded-xl bg-medical-50 dark:bg-medical-900/30 flex items-center justify-center border border-medical-200 dark:border-medical-700">
              <Stethoscope className="w-5 h-5 text-medical-600 dark:text-medical-500" />
            </div>
            <span>SurgiLearn</span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block text-sm font-medium text-slate-700 dark:text-slate-300">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-3.5 py-1.5 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="px-3.5 py-1.5 rounded-xl text-sm font-medium bg-medical-600 hover:bg-medical-700 text-white shadow-sm"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-20 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 pt-20 lg:pt-6 px-4 pb-6 transition-transform duration-200 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <nav className="space-y-1.5">
            {navItems
              .filter((item) => !item.protected || user)
              .map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-400'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </NavLink>
              ))}
          </nav>

          <div className="mt-8 p-4 rounded-2xl bg-tealsoft-50 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/50">
            <div className="flex items-center gap-2 text-tealsoft-600 dark:text-teal-400 font-semibold text-xs uppercase tracking-wider mb-1">
              <BookOpen className="w-4 h-4" />
              Phase 1 Active
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Foundation, authentication, and database models are ready. Browse & study modules arrive in Phase 2.
            </p>
          </div>
        </aside>

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-10 bg-slate-900/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Outlet />
          </div>

          {/* Educational Disclaimer Footer */}
          <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-5 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-medium">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>For educational use only. Not a substitute for professional medical training or advice.</span>
              </div>
              <span>© {new Date().getFullYear()} SurgiLearn</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
