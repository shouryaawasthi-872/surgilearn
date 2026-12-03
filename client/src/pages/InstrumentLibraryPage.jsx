import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Wrench } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';

const CATEGORIES = [
  'All',
  'Cutting',
  'Grasping',
  'Retracting',
  'Suturing',
  'Suction',
  'Imaging',
  'Microsurgical',
];

export default function InstrumentLibraryPage() {
  const [instruments, setInstruments] = useState([]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());

    api
      .get(`/instruments?${params.toString()}`)
      .then((res) => setInstruments(res.data))
      .finally(() => setLoading(false));
  }, [category, query]);

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Instrument Library' }]} />

      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Surgical Instrument Library</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Filter by category or search to study how each instrument is used and sterilized.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-medical-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter instruments..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-40 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : instruments.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-500">
          No instruments match your filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {instruments.map((inst) => (
            <Link
              key={inst._id}
              to={`/instruments/${inst.slug}`}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-medical-400 transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {inst.category}
                  </span>
                </div>
                <h2 className="font-semibold text-slate-900 dark:text-white group-hover:text-medical-600 dark:group-hover:text-medical-400 transition-colors">
                  {inst.name}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 line-clamp-2">
                  {inst.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
