import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, BookOpen, ShieldCheck, Stethoscope, Wrench } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import api from '../services/api';

const features = [
  {
    title: 'Body Systems & Diseases',
    description: 'Explore organs, pathophysiology, symptoms, and treatments in a structured clinical hierarchy.',
    icon: Activity,
    to: '/body-systems',
    color: 'bg-sky-50 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400',
  },
  {
    title: 'Step-by-Step Surgeries',
    description: 'Study surgical procedures from pre-op prep to post-op care, including cataract surgery and appendectomy.',
    icon: Stethoscope,
    to: '/body-systems',
    color: 'bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
  },
  {
    title: 'Surgical Instrument Library',
    description: 'Master 15+ essential instruments with usage notes, sterilization standards, and side-by-side comparisons.',
    icon: Wrench,
    to: '/instruments',
    color: 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
  },
];

export default function HomePage() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState({ bodySystems: 0, diseases: 0, surgeries: 0, instruments: 0 });

  useEffect(() => {
    api.get('/stats').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  const dynamicFeatures = features.map((f) =>
    f.title === 'Surgical Instrument Library'
      ? {
          ...f,
          description: `Master ${stats.instruments > 0 ? stats.instruments : 'essential'} surgical instruments with usage notes, sterilization standards, and side-by-side comparisons.`,
        }
      : f
  );

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 sm:p-10 shadow-sm">
        <div className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4" />
            Interactive Surgical & Anatomy Learning
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Master Human Anatomy, Surgeries & Instruments
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            SurgiLearn helps medical and health-science students study diseases, step-by-step surgical procedures, and
            operating room instruments in one clean, structured workspace.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-medium text-sm shadow-sm transition-colors"
              >
                Go to My Progress
                <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white font-medium text-sm shadow-sm transition-colors"
              >
                Start Studying Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/body-systems"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              Browse Body Systems
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dynamicFeatures.map(({ title, description, icon: Icon, to, color }) => (
          <Link
            key={title}
            to={to}
            className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:border-medical-300 dark:hover:border-medical-700 transition-all shadow-sm"
          >
            <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center mb-4`}>
              <Icon className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-medical-600 dark:group-hover:text-medical-400 transition-colors">
              {title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
