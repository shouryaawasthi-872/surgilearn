import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Gamepad2, RotateCcw, Wrench } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';

export default function SimulatorPage() {
  const [mode, setMode] = useState('steps'); // 'steps' | 'instruments'
  const [surgery, setSurgery] = useState(null);
  const [orderedSteps, setOrderedSteps] = useState([]);
  const [selectedInstruments, setSelectedInstruments] = useState({});
  const [allInstruments, setAllInstruments] = useState([]);
  const [stepScore, setStepScore] = useState(null);

  // Instrument identification game state
  const [gameIndex, setGameIndex] = useState(0);
  const [gameAnswer, setGameAnswer] = useState('');
  const [gameResult, setGameResult] = useState(null);

  useEffect(() => {
    Promise.all([
      api.get('/surgeries/phacoemulsification-cataract-surgery'),
      api.get('/instruments'),
    ]).then(([surgRes, instRes]) => {
      setSurgery(surgRes.data);
      const shuffled = [...(surgRes.data.steps || [])].sort(() => Math.random() - 0.5);
      setOrderedSteps(shuffled);
      setAllInstruments(instRes.data);
    });
  }, []);

  const moveStep = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= orderedSteps.length) return;
    const copy = [...orderedSteps];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    setOrderedSteps(copy);
  };

  const checkSimulation = () => {
    let correctOrder = 0;
    let correctInst = 0;
    orderedSteps.forEach((step, idx) => {
      if (step.order === idx + 1) correctOrder += 1;
      const expectedIds = (step.instrumentsUsed || []).map((i) => i._id);
      if (expectedIds.includes(selectedInstruments[step._id])) correctInst += 1;
    });
    setStepScore({
      order: correctOrder,
      instruments: correctInst,
      total: orderedSteps.length,
    });
  };

  const resetSimulation = () => {
    if (!surgery) return;
    setOrderedSteps([...surgery.steps].sort(() => Math.random() - 0.5));
    setSelectedInstruments({});
    setStepScore(null);
  };

  const currentInst = allInstruments[gameIndex];
  const instOptions = currentInst
    ? [
        currentInst,
        ...allInstruments.filter((i) => i._id !== currentInst._id).slice(0, 3),
      ].sort((a, b) => a.name.localeCompare(b.name))
    : [];

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Interactive Simulator' }]} />

      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Interactive Practice Simulator</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Practice ordering surgical steps, matching instruments, and identifying tools.
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setMode('steps')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
            mode === 'steps'
              ? 'bg-medical-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <Gamepad2 className="w-4 h-4" />
          Step-Order Simulator
        </button>
        <button
          onClick={() => setMode('instruments')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${
            mode === 'instruments'
              ? 'bg-medical-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
          }`}
        >
          <Wrench className="w-4 h-4" />
          Instrument ID Game
        </button>
      </div>

      {mode === 'steps' && surgery && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
            <h2 className="font-semibold text-lg">{surgery.name} — Arrange Steps &amp; Pick Instruments</h2>
            <p className="text-xs text-slate-500 mt-1">
              Use the up/down arrows to put the steps in the correct surgical order, then select the primary instrument.
            </p>
          </div>

          {orderedSteps.map((step, idx) => (
            <div
              key={step._id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => moveStep(idx, -1)}
                    disabled={idx === 0}
                    className="p-1 rounded bg-slate-100 dark:bg-slate-800 disabled:opacity-30"
                    aria-label="Move step up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => moveStep(idx, 1)}
                    disabled={idx === orderedSteps.length - 1}
                    className="p-1 rounded bg-slate-100 dark:bg-slate-800 disabled:opacity-30"
                    aria-label="Move step down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <div className="text-xs font-semibold text-medical-600">Position {idx + 1}</div>
                  <div className="font-medium text-sm">{step.title}</div>
                </div>
              </div>

              <select
                value={selectedInstruments[step._id] || ''}
                onChange={(e) =>
                  setSelectedInstruments((prev) => ({ ...prev, [step._id]: e.target.value }))
                }
                className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
              >
                <option value="">Select instrument...</option>
                {allInstruments.map((inst) => (
                  <option key={inst._id} value={inst._id}>
                    {inst.name}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <div className="flex items-center gap-4">
            <button
              onClick={checkSimulation}
              className="px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white text-sm font-medium"
            >
              Check Simulation
            </button>
            <button
              onClick={resetSimulation}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm"
            >
              <RotateCcw className="w-4 h-4" />
              Shuffle &amp; Retry
            </button>
          </div>

          {stepScore && (
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="w-5 h-5" />
              <span>
                Step Order: <strong>{stepScore.order}/{stepScore.total}</strong> · Instruments:{' '}
                <strong>{stepScore.instruments}/{stepScore.total}</strong>
              </span>
            </div>
          )}
        </div>
      )}

      {mode === 'instruments' && currentInst && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-medical-600">
            Category: {currentInst.category}
          </div>
          <p className="text-base font-medium text-slate-900 dark:text-white">
            Which surgical instrument matches this description?
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60">
            {currentInst.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {instOptions.map((opt) => (
              <button
                key={opt._id}
                onClick={() => {
                  setGameAnswer(opt._id);
                  setGameResult(opt._id === currentInst._id);
                }}
                className={`p-3 rounded-xl border text-left text-sm transition-colors ${
                  gameAnswer === opt._id
                    ? gameResult
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30'
                      : 'border-red-400 bg-red-50 dark:bg-red-900/30'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {opt.name}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              setGameAnswer('');
              setGameResult(null);
              setGameIndex((prev) => (prev + 1) % allInstruments.length);
            }}
            className="px-4 py-2 rounded-xl bg-medical-600 text-white text-sm font-medium"
          >
            Next Instrument
          </button>
        </div>
      )}
    </div>
  );
}
