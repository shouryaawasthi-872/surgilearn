import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Activity, ArrowRight, Clock, HeartPulse, Stethoscope } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';

export default function BodySystemDetailPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/body-systems/${slug}`)
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load body system'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />;
  }

  if (error || !data) {
    return (
      <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300">
        {error || 'Body system not found'}
      </div>
    );
  }

  const { system, diseases, surgeries } = data;

  return (
    <div className="space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Body Systems', to: '/body-systems' },
          { label: system.name },
        ]}
      />

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{system.name}</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">{system.description}</p>
      </div>

      {/* Organs */}
      <section>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-medical-600" />
          Organs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {system.organs?.map((organ) => (
            <div
              key={organ._id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5"
            >
              <h3 className="font-semibold text-lg text-slate-900 dark:text-white">{organ.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{organ.description}</p>
              {organ.functions?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {organ.functions.map((fn) => (
                    <span
                      key={fn}
                      className="text-xs px-2.5 py-1 rounded-full bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300"
                    >
                      {fn}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Diseases */}
      <section>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-sky-600" />
          Diseases & Conditions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {diseases.map((disease) => (
            <Link
              key={disease._id}
              to={`/diseases/${disease.slug}`}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-medical-400 transition-all"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg group-hover:text-medical-600 dark:group-hover:text-medical-400">
                  {disease.name}
                </h3>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-medical-600" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                {disease.overview}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Surgeries */}
      <section>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Stethoscope className="w-5 h-5 text-teal-600" />
          Surgical Procedures
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {surgeries.map((surgery) => (
            <Link
              key={surgery._id}
              to={`/surgeries/${surgery.slug}`}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-400 transition-all"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-lg group-hover:text-teal-600 dark:group-hover:text-teal-400">
                  {surgery.name}
                </h3>
                <span className="text-xs px-2.5 py-1 rounded-full bg-tealsoft-50 dark:bg-teal-900/30 text-tealsoft-600 dark:text-teal-300 shrink-0">
                  {surgery.difficultyLevel}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                {surgery.purpose}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                <span>~{surgery.estimatedStudyTime} min study</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
