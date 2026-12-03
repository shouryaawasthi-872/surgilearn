import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Stethoscope } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';
import StudyToolbar from '../components/StudyToolbar';
import GlossaryText from '../components/GlossaryText';

export default function DiseaseDetailPage() {
  const { slug } = useParams();
  const [disease, setDisease] = useState(null);
  const [simpleMode, setSimpleMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/diseases/${slug}`)
      .then((res) => setDisease(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load disease'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />;
  if (error || !disease) {
    return (
      <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300">
        {error || 'Disease not found'}
      </div>
    );
  }

  const sections = [
    { title: 'Causes', items: disease.causes },
    { title: 'Symptoms', items: disease.symptoms },
    { title: 'Risk Factors', items: disease.riskFactors },
    { title: 'Treatment Options', items: disease.treatmentOptions },
    { title: 'Complications', items: disease.complications },
    { title: 'Prevention', items: disease.prevention },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Body Systems', to: '/body-systems' },
          disease.bodySystem && {
            label: disease.bodySystem.name,
            to: `/body-systems/${disease.bodySystem.slug}`,
          },
          { label: disease.name },
        ].filter(Boolean)}
      />

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm space-y-4">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{disease.name}</h1>
        <StudyToolbar
          itemType="disease"
          itemId={disease._id}
          title={disease.name}
          slug={disease.slug}
          simpleMode={simpleMode}
          onToggleSimpleMode={() => setSimpleMode(!simpleMode)}
          flashcards={[
            { front: `What is ${disease.name}?`, back: disease.simpleOverview || disease.overview },
            ...(disease.symptoms?.length ? [{ front: `Key symptoms of ${disease.name}?`, back: disease.symptoms.join(', ') }] : []),
          ]}
        />
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          <GlossaryText text={simpleMode && disease.simpleOverview ? disease.simpleOverview : disease.overview} />
        </p>
        {disease.diagnosis && (
          <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-sm">
            <span className="font-semibold text-slate-800 dark:text-slate-200">Diagnosis: </span>
            <span className="text-slate-600 dark:text-slate-300">{disease.diagnosis}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {sections.map(
          ({ title, items }) =>
            items?.length > 0 && (
              <div
                key={title}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5"
              >
                <h2 className="font-semibold text-lg mb-3 text-slate-900 dark:text-white">{title}</h2>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                  {items.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )
        )}
      </div>

      {disease.relatedSurgeries?.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-teal-600" />
            Related Surgical Procedures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {disease.relatedSurgeries.map((s) => (
              <Link
                key={s._id}
                to={`/surgeries/${s.slug}`}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-teal-400 transition-colors"
              >
                <div>
                  <div className="font-medium text-slate-900 dark:text-white">{s.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {s.difficultyLevel} · ~{s.estimatedStudyTime} min
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-teal-600" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
