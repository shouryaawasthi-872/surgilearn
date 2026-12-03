import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeftRight, ShieldCheck, Wrench } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';

export default function InstrumentDetailPage() {
  const { slug } = useParams();
  const [instrument, setInstrument] = useState(null);
  const [allInstruments, setAllInstruments] = useState([]);
  const [compareSlug, setCompareSlug] = useState('');
  const [compareTarget, setCompareTarget] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setCompareSlug('');
    setCompareTarget(null);
    Promise.all([api.get(`/instruments/${slug}`), api.get('/instruments')])
      .then(([instRes, allRes]) => {
        setInstrument(instRes.data);
        setAllInstruments(allRes.data.filter((i) => i.slug !== slug));
      })
      .finally(() => setLoading(false));
  }, [slug]);

  useEffect(() => {
    if (!compareSlug) {
      setCompareTarget(null);
      return;
    }
    api.get(`/instruments/${compareSlug}`).then((res) => setCompareTarget(res.data));
  }, [compareSlug]);

  if (loading) return <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />;
  if (!instrument) return <div className="p-6 text-red-600">Instrument not found</div>;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: 'Instrument Library', to: '/instruments' },
          { label: instrument.name },
        ]}
      />

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300">
            {instrument.category}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{instrument.name}</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">{instrument.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-2 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-medical-600" />
            How It Is Used
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{instrument.howItIsUsed}</p>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-2 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-teal-600" />
            Handling & Sterilization
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {instrument.handlingAndSterilization || 'Standard autoclave sterilization.'}
          </p>
        </div>
      </div>

      {instrument.commonVariants?.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-3">Common Variants</h2>
          <div className="flex flex-wrap gap-2">
            {instrument.commonVariants.map((v) => (
              <span
                key={v}
                className="text-xs px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              >
                {v}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Compare Instruments Feature */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-medical-600" />
            Compare Instruments
          </h2>
          <select
            value={compareSlug}
            onChange={(e) => setCompareSlug(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500"
          >
            <option value="">Select an instrument to compare...</option>
            {allInstruments.map((i) => (
              <option key={i._id} value={i.slug}>
                {i.name} ({i.category})
              </option>
            ))}
          </select>
        </div>

        {compareTarget && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            {[instrument, compareTarget].map((item) => (
              <div
                key={item._id}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-sm"
              >
                <div className="font-semibold text-base text-slate-900 dark:text-white">{item.name}</div>
                <div className="text-xs text-medical-600 dark:text-medical-400 font-medium">{item.category}</div>
                <p className="text-slate-600 dark:text-slate-300">{item.description}</p>
                <div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">Use: </span>
                  <span className="text-slate-600 dark:text-slate-300">{item.howItIsUsed}</span>
                </div>
                <div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">Sterilization: </span>
                  <span className="text-slate-600 dark:text-slate-300">{item.handlingAndSterilization}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
