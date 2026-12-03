import { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import api from '../services/api';
import Breadcrumbs from '../components/Breadcrumbs';

export default function AdminPage() {
  const [type, setType] = useState('instruments');
  const [jsonInput, setJsonInput] = useState('');
  const [status, setStatus] = useState('');

  const handleBulkImport = async () => {
    try {
      const items = JSON.parse(jsonInput);
      const { data } = await api.post('/admin/bulk-import', { type, items });
      setStatus(`Imported ${data.count} ${type} successfully.`);
      setJsonInput('');
    } catch (err) {
      setStatus(err.response?.data?.message || 'Invalid JSON or import failed.');
    }
  };

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: 'Admin Panel' }]} />

      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Content Manager</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Bulk import or manage body systems, diseases, surgeries, and instruments.
        </p>
      </div>

      {status && (
        <div className="p-3.5 rounded-xl bg-medical-50 dark:bg-medical-900/30 text-medical-700 dark:text-medical-300 text-sm">
          {status}
        </div>
      )}

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <Upload className="w-5 h-5 text-medical-600" />
            Bulk JSON Import
          </h2>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm"
          >
            <option value="bodySystems">Body Systems</option>
            <option value="diseases">Diseases</option>
            <option value="surgeries">Surgeries</option>
            <option value="instruments">Instruments</option>
          </select>
        </div>

        <textarea
          rows={8}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder='[{"name": "Example Instrument", "slug": "example-instrument", "category": "Cutting", "description": "...", "howItIsUsed": "..."}]'
          className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-xs"
        />

        <button
          onClick={handleBulkImport}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-medical-600 hover:bg-medical-700 text-white text-sm font-medium"
        >
          <Plus className="w-4 h-4" />
          Import JSON
        </button>
      </div>
    </div>
  );
}
