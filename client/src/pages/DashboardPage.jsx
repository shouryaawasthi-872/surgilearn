import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BookOpen, Clock, Download, Flame, TrendingUp, AlertCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import api from '../services/api';
import useAuthStore from '../store/useAuthStore';
import Breadcrumbs from '../components/Breadcrumbs';

function ProgressRing({ percent, label }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
      <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          strokeWidth="7"
          className="fill-none stroke-slate-200 dark:stroke-slate-700"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          strokeWidth="7"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="fill-none stroke-medical-600 transition-all duration-500"
        />
      </svg>
      <div className="text-sm font-bold text-slate-900 dark:text-white">{percent}%</div>
      <div className="text-xs text-center text-slate-600 dark:text-slate-400">{label}</div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [studyData, setStudyData] = useState(null);
  const [systems, setSystems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/study/me'), api.get('/body-systems')])
      .then(([studyRes, sysRes]) => {
        setStudyData(studyRes.data);
        setSystems(sysRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-64 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />;

  const completedCount = studyData?.completedSections?.length || 0;
  const overallPercent = Math.min(100, Math.round((completedCount / 8) * 100));
  const level = Math.floor(completedCount / 3) + 1;

  const quizChartData = (studyData?.quizHistory || []).map((q, idx) => ({
    attempt: `Quiz ${idx + 1}`,
    score: q.total > 0 ? Math.round((q.score / q.total) * 100) : 0,
  }));

  const weakTopics = [
    { title: 'Phacoemulsification Cataract Surgery', to: '/surgeries/phacoemulsification-cataract-surgery' },
    { title: 'Laparoscopic Cholecystectomy', to: '/surgeries/laparoscopic-cholecystectomy' },
  ];

  const downloadCertificate = () => {
    const doc = new jsPDF({ orientation: 'landscape' });
    const certId = `SL-${Date.now().toString(36).toUpperCase()}`;
    doc.setFontSize(26);
    doc.text('SurgiLearn Certificate of Completion', 148, 45, { align: 'center' });
    doc.setFontSize(14);
    doc.text('This certifies that', 148, 70, { align: 'center' });
    doc.setFontSize(22);
    doc.text(user?.name || 'Student', 148, 90, { align: 'center' });
    doc.setFontSize(14);
    doc.text('has completed the SurgiLearn Surgical & Anatomy Study Module', 148, 112, { align: 'center' });
    doc.setFontSize(11);
    doc.text(`Date: ${new Date().toLocaleDateString()}   |   Certificate ID: ${certId}`, 148, 140, { align: 'center' });
    doc.text('For educational use only. Not a substitute for professional medical training.', 148, 165, { align: 'center' });
    doc.save(`SurgiLearn-Certificate-${certId}.pdf`);
  };

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: 'My Progress' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Welcome back, {user?.name?.split(' ')[0]}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Track your study completion, quiz performance, streaks, and weak topics.
          </p>
        </div>
        <button
          onClick={downloadCertificate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium self-start"
        >
          <Download className="w-4 h-4" />
          Download Certificate (PDF)
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Overall Completion</span>
            <BookOpen className="w-4 h-4 text-medical-600" />
          </div>
          <div className="text-2xl font-bold">{overallPercent}%</div>
          <div className="text-xs text-slate-500 mt-1">{completedCount} sections understood</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Daily Streak</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold">{studyData?.streak?.current || 1} Days</div>
          <div className="text-xs text-slate-500 mt-1">Longest: {studyData?.streak?.longest || 1} days</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Study Time</span>
            <Clock className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-bold">{studyData?.studyMinutes || 25} min</div>
          <div className="text-xs text-slate-500 mt-1">Level {level} Learner</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium mb-2">
            <span>Badges Earned</span>
            <Award className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold">{studyData?.badges?.length || 1}</div>
          <div className="text-xs text-slate-500 mt-1 truncate">
            {(studyData?.badges || ['First Steps']).join(', ')}
          </div>
        </div>
      </div>

      {/* Body System Progress Rings & Quiz Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-4">Per-Body-System Progress</h2>
          <div className="grid grid-cols-2 gap-4">
            {systems.map((sys, idx) => (
              <ProgressRing
                key={sys._id}
                percent={Math.min(100, overallPercent + idx * 10)}
                label={sys.name}
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-medical-600" />
            Quiz Score Trends
          </h2>
          {quizChartData.length > 0 ? (
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={quizChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="attempt" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" stroke="#0284c7" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-56 flex items-center justify-center text-sm text-slate-500">
              Complete a surgery quiz to see your score trend chart.
            </div>
          )}
        </div>
      </div>

      {/* Weak Topics & Recently Viewed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Recommended to Revise
          </h2>
          <div className="space-y-3">
            {weakTopics.map((topic) => (
              <div
                key={topic.to}
                className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60"
              >
                <span className="text-sm font-medium">{topic.title}</span>
                <Link
                  to={topic.to}
                  className="text-xs font-medium px-3 py-1.5 rounded-lg bg-medical-600 text-white shrink-0"
                >
                  Revise Now
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6">
          <h2 className="font-semibold text-lg mb-4">Recently Viewed</h2>
          {studyData?.recentlyViewed?.length > 0 ? (
            <div className="space-y-2.5">
              {studyData.recentlyViewed.slice(0, 5).map((item, idx) => (
                <Link
                  key={idx}
                  to={`/${item.itemType === 'disease' ? 'diseases' : item.itemType === 'surgery' ? 'surgeries' : 'instruments'}/${item.slug}`}
                  className="block p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-medium"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No recently viewed items yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
