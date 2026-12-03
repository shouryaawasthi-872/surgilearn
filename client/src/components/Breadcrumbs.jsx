import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-6">
      <Link
        to="/"
        className="inline-flex items-center gap-1 hover:text-medical-600 dark:hover:text-medical-400 transition-colors"
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          <ChevronRight className="w-4 h-4 text-slate-400" />
          {item.to ? (
            <Link
              to={item.to}
              className="hover:text-medical-600 dark:hover:text-medical-400 transition-colors"
            >
              {item.label}
            </Link>
          ) : (
            <span className="font-medium text-slate-800 dark:text-slate-200">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
