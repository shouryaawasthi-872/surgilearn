import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Eye, Stethoscope } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';

const iconMap = {
  Eye,
  Stethoscope,
  Activity,
};

export default function BodySystemsPage() {
  const [systems, setSystems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/body-systems')
      .then((res) => setSystems(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load body systems'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Breadcrumbs items={[{ label: 'Body Systems' }]} />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Body Systems</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Select a body system to explore its organs, related diseases, and surgical procedures.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2].map((n) => (
            <div key={n} className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systems.map((sys) => {
            const Icon = iconMap[sys.icon] || Activity;
            return (
              <Link
                key={sys._id}
                to={`/body-systems/${sys.slug}`}
                className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 hover:border-medical-400 dark:hover:border-medical-600 transition-all shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-medical-50 dark:bg-medical-900/30 text-medical-600 dark:text-medical-400 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {sys.organs?.length || 0} {sys.organs?.length === 1 ? 'Organ' : 'Organs'}
                    </span>
                  </div>
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-medical-600 dark:group-hover:text-medical-400 transition-colors">
                    {sys.name}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                    {sys.description}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-medical-600 dark:text-medical-400">
                  Explore system
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
