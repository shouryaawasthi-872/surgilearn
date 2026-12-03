import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Target } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const PLANS = {
  ophthalmic: {
    title: 'Ophthalmic Surgery Mastery (5-Day Plan)',
    days: [
      { day: 'Day 1', task: 'Study Ophthalmic System & Cataract overview', to: '/diseases/cataract' },
      { day: 'Day 2', task: 'Master Phacoemulsification Cataract Surgery steps', to: '/surgeries/phacoemulsification-cataract-surgery' },
      { day: 'Day 3', task: 'Review Microsurgical Eye Instruments', to: '/instruments' },
      { day: 'Day 4', task: 'Study Retinal Detachment & Pars Plana Vitrectomy', to: '/surgeries/pars-plana-vitrectomy' },
      { day: 'Day 5', task: 'Take Quizzes & Step-Order Simulator', to: '/simulator' },
    ],
  },
  digestive: {
    title: 'Digestive Surgery Basics (4-Day Plan)',
    days: [
      { day: 'Day 1', task: 'Study Acute Appendicitis & Cholelithiasis', to: '/body-systems/digestive-system' },
      { day: 'Day 2', task: 'Master Laparoscopic Appendectomy steps', to: '/surgeries/laparoscopic-appendectomy' },
      { day: 'Day 3', task: 'Master Laparoscopic Cholecystectomy & Critical View of Safety', to: '/surgeries/laparoscopic-cholecystectomy' },
      { day: 'Day 4', task: 'Review Grasping & Suturing Instruments', to: '/instruments' },
    ],
  },
};

export default function StudyPlanPage() {
  const [goal, setGoal] = useState('ophthalmic');
  const [completed, setCompleted] = useState([]);

  const toggleDay = (day) => {
    setCompleted((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const plan = PLANS[goal];

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Study Plan' }]} />

      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Personal Study Plan</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Pick a learning goal to generate a structured daily study schedule.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setGoal('ophthalmic')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border ${
            goal === 'ophthalmic'
              ? 'bg-medical-600 text-white border-medical-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
          }`}
        >
          <Target className="w-4 h-4" />
          Ophthalmic Surgery Mastery
        </button>
        <button
          onClick={() => setGoal('digestive')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border ${
            goal === 'digestive'
              ? 'bg-medical-600 text-white border-medical-600'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'
          }`}
        >
          <Target className="w-4 h-4" />
          Digestive Surgery Basics
        </button>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="w-5 h-5 text-medical-600" />
          {plan.title}
        </h2>
        <div className="space-y-3">
          {plan.days.map((item) => {
            const done = completed.includes(item.day);
            return (
              <div
                key={item.day}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60"
              >
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleDay(item.day)}
                    className={`p-1 rounded-full ${done ? 'text-emerald-600' : 'text-slate-400'}`}
                    aria-label={`Mark ${item.day} complete`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                  <div>
                    <div className="text-xs font-semibold text-medical-600 dark:text-medical-400">{item.day}</div>
                    <div className={`text-sm font-medium ${done ? 'line-through text-slate-400' : ''}`}>
                      {item.task}
                    </div>
                  </div>
                </div>
                <Link
                  to={item.to}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300 shrink-0"
                >
                  Open
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
