import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, GraduationCap } from 'lucide-react';
import api from '../api/client';
import type { Teacher, PagedResult } from '../types';

export const TeacherManagement = () => {
  const [data, setData] = useState<PagedResult<Teacher> | null>(null);

  useEffect(() => {
    api.get('/teachers').then(res => setData(res.data));
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex justify-between items-center mb-8">
         <h3 className="text-lg font-bold text-slate-800">Gestion des Enseignants</h3>
         <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
            <Plus size={18} /> Ajouter
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.items.map((teacher) => (
          <div key={teacher.id} className="p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-md transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                <GraduationCap />
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 text-slate-400 hover:text-indigo-600"><Edit2 size={16}/></button>
                <button className="p-1 text-slate-400 hover:text-red-600"><Trash2 size={16}/></button>
              </div>
            </div>
            <h4 className="font-bold text-slate-800">{teacher.firstName} {teacher.lastName}</h4>
            <p className="text-sm text-indigo-600 font-medium">{teacher.subject}</p>
            <div className="mt-4 pt-4 border-t border-slate-50 space-y-2">
              <p className="text-xs text-slate-500 flex justify-between">Email: <span className="text-slate-700">{teacher.email}</span></p>
              <p className="text-xs text-slate-500 flex justify-between">Tél: <span className="text-slate-700">{teacher.phone || '-'}</span></p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
