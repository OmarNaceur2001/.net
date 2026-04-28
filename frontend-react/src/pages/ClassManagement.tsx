import { useEffect, useState } from 'react';
import { Plus, Users, BookOpen } from 'lucide-react';
import api from '../api/client';
import type { SchoolClass } from '../types';

export const ClassManagement = () => {
  const [classes, setClasses] = useState<SchoolClass[]>([]);

  useEffect(() => {
    api.get('/classes').then(res => setClasses(res.data));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800">Structures Scolaires</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors">
          <Plus size={18} /> Nouvelle Classe
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {classes.map((c) => (
          <div key={c.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-6">
            <div className="w-20 h-20 rounded-2xl bg-emerald-50 text-emerald-600 flex flex-col items-center justify-center font-bold border border-emerald-100">
               <span className="text-xs uppercase opacity-70">Salle</span>
               <span className="text-xl">{c.roomNumber || '?'}</span>
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-bold text-slate-800">{c.name}</h4>
                  <p className="text-sm text-slate-500">{c.level}</p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded">Actif</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="flex items-center gap-2 text-slate-600">
                  <Users size={16} />
                  <span className="text-sm font-medium">{c.studentCount} / {c.capacity} Élèves</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <BookOpen size={16} />
                  <span className="text-sm font-medium">{c.teacherName || 'Aucun pro.'}</span>
                </div>
              </div>
              
              <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full" 
                  style={{ width: `${(c.studentCount / c.capacity) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
