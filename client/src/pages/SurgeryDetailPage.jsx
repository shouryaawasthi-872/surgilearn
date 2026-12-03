import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Clock, ShieldAlert, Wrench } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';
import StudyToolbar from '../components/StudyToolbar';
import GlossaryText from '../components/GlossaryText';
import QuizEngine from '../components/QuizEngine';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'steps', label: 'Procedure Steps' },
  { id: 'instruments', label: 'Instruments' },
  { id: 'risks', label: 'Risks' },
  { id: 'recovery', label: 'Recovery' },
  { id: 'quiz', label: 'Quiz' },
];

export default function SurgeryDetailPage() {
  const { slug } = useParams();
  const [surgery, setSurgery] = useState(null);
  const [simpleMode, setSimpleMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setActiveTab('overview');
    api
      .get(`/surgeries/${slug}`)
      .then((res) => setSurgery(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Failed to load surgery'))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />;
  if (error || !surgery) {
    return (
      <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300">
        {error || 'Surgery not found'}
      </div>
    );
  }

  // Collect unique instruments used across all steps
  const uniqueInstruments = [];
  const seenIds = new Set();
  surgery.steps?.forEach((step) => {
    step.instrumentsUsed?.forEach((inst) => {
      if (inst && !seenIds.has(inst._id)) {
        seenIds.add(inst._id);
        uniqueInstruments.push(inst);
      }
    });
  });

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Body Systems', to: '/body-systems' },
          surgery.bodySystem && {
            label: surgery.bodySystem.name,
            to: `/body-systems/${surgery.bodySystem.slug}`,
          },
          { label: surgery.name },
        ].filter(Boolean)}
      />

      {/* Surgery Header */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-tealsoft-50 dark:bg-teal-900/30 text-tealsoft-600 dark:text-teal-300">
            {surgery.difficultyLevel}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <Clock className="w-3.5 h-3.5" />~{surgery.estimatedStudyTime} min study
          </span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{surgery.name}</h1>
        <StudyToolbar
          itemType="surgery"
          itemId={surgery._id}
          title={surgery.name}
          slug={surgery.slug}
          simpleMode={simpleMode}
          onToggleSimpleMode={() => setSimpleMode(!simpleMode)}
          flashcards={
            surgery.steps?.map((s) => ({
              front: `Step ${s.order}: ${s.title}`,
              back: s.simpleExplanation || s.explanation,
            })) || []
          }
        />
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          <GlossaryText text={simpleMode && surgery.simplePurpose ? surgery.simplePurpose : surgery.purpose} />
        </p>
      </div>

      {/* Educational Disclaimer Banner on Every Surgery Page */}
      <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm text-amber-800 dark:text-amber-300">
        <ShieldAlert className="w-4 h-4 shrink-0" />
        <span>For educational use only. Not a substitute for professional medical training or advice.</span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-medical-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="font-semibold text-lg mb-3">Indications</h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {surgery.indications?.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="font-semibold text-lg mb-3">Contraindications</h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {surgery.contraindications?.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="font-semibold text-lg mb-3">Pre-Op Preparation</h2>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {surgery.preOpPreparation?.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="font-semibold text-lg mb-3">Anesthesia</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">{surgery.anesthesiaType}</p>
          </div>
        </div>
      )}

      {activeTab === 'steps' && (
        <div className="space-y-4">
          {surgery.steps
            ?.slice()
            .sort((a, b) => a.order - b.order)
            .map((step) => (
              <div
                key={step._id || step.order}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-8 rounded-full bg-medical-50 dark:bg-medical-900/40 text-medical-700 dark:text-medical-300 font-bold text-sm flex items-center justify-center">
                    {step.order}
                  </span>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{step.title}</h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.explanation}</p>

                {step.instrumentsUsed?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {step.instrumentsUsed.map((inst) => (
                      <Link
                        key={inst._id}
                        to={`/instruments/${inst.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:underline"
                      >
                        <Wrench className="w-3.5 h-3.5" />
                        {inst.name}
                      </Link>
                    ))}
                  </div>
                )}

                {step.safetyPoints?.length > 0 && (
                  <div className="mt-3 flex items-start gap-2 text-xs text-teal-700 dark:text-teal-300 bg-tealsoft-50 dark:bg-teal-950/30 p-3 rounded-xl">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Safety: {step.safetyPoints.join(' · ')}</span>
                  </div>
                )}

                {step.commonMistakes?.length > 0 && (
                  <div className="mt-2 flex items-start gap-2 text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/30 p-3 rounded-xl">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Avoid: {step.commonMistakes.join(' · ')}</span>
                  </div>
                )}
              </div>
            ))}
        </div>
      )}

      {activeTab === 'instruments' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {uniqueInstruments.map((inst) => (
            <Link
              key={inst._id}
              to={`/instruments/${inst.slug}`}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-medical-400 transition-colors"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-semibold text-slate-900 dark:text-white">{inst.name}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {inst.category}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{inst.simpleDescription}</p>
            </Link>
          ))}
        </div>
      )}

      {activeTab === 'risks' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-3">Potential Risks & Complications</h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
            {surgery.risks?.map((r, i) => <li key={i}>{r}</li>)}
          </ul>
        </div>
      )}

      {activeTab === 'recovery' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-semibold text-lg mb-2">Recovery Timeline</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">{surgery.recoveryTimeline}</p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-semibold text-lg mb-3">Post-Operative Care</h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {surgery.postOpCare?.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        </div>
      )}

      {activeTab === 'quiz' && (
        <QuizEngine surgeryId={surgery._id} questions={surgery.quiz || []} />
      )}
    </div>
  );
}
