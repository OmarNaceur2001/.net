import { useEffect, useState } from 'react';
import { 
  Calendar, 
  Clock, 
  AlertCircle, 
  FileText,
  User as UserIcon,
  MessageSquare
} from 'lucide-react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

export const UserDashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (user?.studentId) {
      api.get(`/dashboard/user/${user.studentId}`).then(res => setStats(res.data));
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <UserIcon size={20} />
          </div>
          <div>
            <h1 className="font-bold text-slate-800">Espace Étudiant</h1>
            <p className="text-xs text-slate-500 font-medium">Session : {user?.firstName} {user?.lastName}</p>
          </div>
        </div>
        <button onClick={logout} className="text-sm font-bold text-red-600 px-4 py-2 hover:bg-red-50 rounded-lg transition-colors">
          Quitter
        </button>
      </header>

      <main className="max-w-5xl mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-3xl p-8 text-white shadow-xl shadow-blue-200">
           <h2 className="text-2xl font-bold mb-2">Bonjour, {user?.firstName} ! 👋</h2>
           <p className="text-blue-100 opacity-90 max-w-md text-sm">
             Consultez vos absences récentes et restez à jour sur votre dossier scolaire.
           </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6">
             <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <Clock size={32} />
             </div>
             <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Total Absences</p>
                <p className="text-3xl font-black text-slate-800">{stats?.myTotalAbsences || 0}</p>
             </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-6">
             <div className="w-16 h-16 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                <AlertCircle size={32} />
             </div>
             <div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">En attente</p>
                <p className="text-3xl font-black text-slate-800">{stats?.myPendingAbsences || 0}</p>
             </div>
          </div>
        </div>

        {/* Recent Absences Table */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" /> Vos Absences Récentes
              </h3>
           </div>
           <div className="divide-y divide-slate-50">
              {stats?.recentAbsences.length > 0 ? stats.recentAbsences.map((a: any, i: number) => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
                   <div className="flex items-center gap-4">
                      <div className="text-right">
                         <p className="font-bold text-slate-800">{new Date(a.date).toLocaleDateString()}</p>
                         <p className="text-xs text-slate-400 font-medium">Déclarée le...</p>
                      </div>
                      <div className="h-6 w-px bg-slate-200" />
                      <div>
                         <p className="text-sm font-medium text-slate-700">{a.reason}</p>
                      </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        a.status === 'Justified' ? 'bg-emerald-100 text-emerald-700' : 
                        a.status === 'Unjustified' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {a.status}
                      </span>
                      <button className="text-slate-300 hover:text-blue-600 transition-colors">
                         <MessageSquare size={18} />
                      </button>
                   </div>
                </div>
              )) : (
                <div className="p-12 text-center text-slate-400">
                  <FileText size={48} className="mx-auto mb-4 opacity-20" />
                  <p className="font-medium">Aucune absence enregistrée. Bon travail !</p>
                </div>
              )}
           </div>
        </div>
      </main>
    </div>
  );
};
