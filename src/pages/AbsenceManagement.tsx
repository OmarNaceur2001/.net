import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, AlertCircle, Calendar } from 'lucide-react';
import api from '../api/client';
import type { Absence } from '../types';

const StatusBadge = ({ status }: { status: string }) => {
  const configs: any = {
    Justified: { color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle, label: 'Justifiée' },
    Unjustified: { color: 'bg-red-100 text-red-700', icon: XCircle, label: 'Non justifiée' },
    Pending: { color: 'bg-amber-100 text-amber-700', icon: AlertCircle, label: 'En attente' }
  };
  const config = configs[status] || configs.Pending;
  const Icon = config.icon;
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit ${config.color}`}>
      <Icon size={12} /> {config.label}
    </span>
  );
};

export const AbsenceManagement = () => {
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    api.get('/absences').then(res => setAbsences(res.data));
    api.get('/absences/statistics').then(res => setStats(res.data));
  }, []);

  return (
    <div className="space-y-8">
      {/* Mini Stats */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total</p>
            <p className="text-2xl font-black text-slate-800">{stats.totalAbsences}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Justifiées</p>
            <p className="text-2xl font-black text-emerald-600">{stats.justified}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-red-500 uppercase tracking-wider">Non Justifiées</p>
            <p className="text-2xl font-black text-red-600">{stats.unjustified}</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-xs font-bold text-amber-500 uppercase tracking-wider">En attente</p>
            <p className="text-2xl font-black text-amber-600">{stats.pending}</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Registre des Absences</h3>
          <button className="text-sm font-semibold text-blue-600 hover:text-blue-800">Exporter Historique</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/50">
              <tr className="text-left">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Élève</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Motif</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Durée</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {absences.map((a) => (
                <tr key={a.id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                      <Calendar size={14} className="text-slate-400" />
                      {new Date(a.date).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{a.studentName}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{a.reason}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-medium">{a.duration}h</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
