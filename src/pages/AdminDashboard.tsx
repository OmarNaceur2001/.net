import { useEffect, useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  Clock,
  ArrowUpRight,
  TrendingUp
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import api from '../api/client';

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="text-2xl font-bold text-slate-900 mt-1">{value}</h3>
      </div>
      <div className={`p-4 rounded-xl ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

export const AdminDashboard = () => {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    api.get('/dashboard/admin').then(res => setStats(res.data));
  }, []);

  if (!stats) return <div className="animate-pulse space-y-8">...</div>;

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Élèves" 
          value={stats.totalStudents} 
          icon={Users} 
          color="bg-blue-600" 
        />
        <StatCard 
          title="Enseignants" 
          value={stats.totalTeachers} 
          icon={GraduationCap} 
          color="bg-indigo-600" 
        />
        <StatCard 
          title="Classes" 
          value={stats.totalClasses} 
          icon={BookOpen} 
          color="bg-emerald-600" 
        />
        <StatCard 
          title="Absences Aujourd'hui" 
          value={stats.totalAbsencesToday} 
          icon={Clock} 
          color="bg-amber-600" 
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Tendance des Absences (7 derniers jours)</h3>
            <span className="text-xs bg-slate-100 px-3 py-1 rounded-full text-slate-600 font-medium">Temps réel</span>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.absenceTrend}>
                <defs>
                  <linearGradient id="colorAbsence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1e40af" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#1e40af', strokeWidth: 2 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#1e40af" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorAbsence)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-indigo-800 p-8 rounded-2xl text-white relative overflow-hidden">
          <TrendingUp className="absolute right-[-20px] bottom-[-20px] w-64 h-64 opacity-10 rotate-12" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4">Vue d'ensemble rapide</h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-6">
              Le taux de fréquentation est stable par rapport au mois dernier. 
              Pensez à valider les absences en attente.
            </p>
            <button className="bg-white text-blue-900 font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-blue-50 transition-colors w-full justify-center">
              Générer Rapport <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
