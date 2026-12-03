import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Activity, Stethoscope, Wrench, X } from 'lucide-react';
import api from '../services/api';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState({ diseases: [], surgeries: [], instruments: [] });
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults({ diseases: [], surgeries: [], instruments: [] });
      setOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/search?q=${encodeURIComponent(trimmed)}`);
        setResults(data);
        setOpen(true);
      } catch {
        setResults({ diseases: [], surgeries: [], instruments: [] });
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (path) => {
    setOpen(false);
    setQuery('');
    navigate(path);
  };

  const hasResults =
    results.diseases.length > 0 || results.surgeries.length > 0 || results.instruments.length > 0;

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md hidden md:block">
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim() && setOpen(true)}
          placeholder="Search diseases, surgeries, instruments..."
          className="w-full pl-10 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            aria-label="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden z-50 max-h-96 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-sm text-slate-500">Searching...</div>
          ) : !hasResults ? (
            <div className="p-4 text-sm text-slate-500">No matches found for &ldquo;{query}&rdquo;</div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {results.diseases.length > 0 && (
                <div className="p-2">
                  <div className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Diseases
                  </div>
                  {results.diseases.map((d) => (
                    <button
                      key={d._id}
                      onClick={() => handleSelect(`/diseases/${d.slug}`)}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Activity className="w-4 h-4 text-sky-500 shrink-0" />
                      <span>{d.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.surgeries.length > 0 && (
                <div className="p-2">
                  <div className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Surgeries
                  </div>
                  {results.surgeries.map((s) => (
                    <button
                      key={s._id}
                      onClick={() => handleSelect(`/surgeries/${s.slug}`)}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Stethoscope className="w-4 h-4 text-teal-500 shrink-0" />
                      <span>{s.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {results.instruments.length > 0 && (
                <div className="p-2">
                  <div className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Instruments
                  </div>
                  {results.instruments.map((i) => (
                    <button
                      key={i._id}
                      onClick={() => handleSelect(`/instruments/${i.slug}`)}
                      className="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <span className="flex items-center gap-2.5">
                        <Wrench className="w-4 h-4 text-indigo-500 shrink-0" />
                        <span>{i.name}</span>
                      </span>
                      <span className="text-xs text-slate-400">{i.category}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
