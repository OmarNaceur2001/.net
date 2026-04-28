import { useEffect, useState } from 'react';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Filter
} from 'lucide-react';
import api from '../api/client';
import type { Student, PagedResult } from '../types';

export const StudentManagement = () => {
  const [data, setData] = useState<PagedResult<Student> | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const fetchData = async () => {
    const res = await api.get(`/students?search=${search}&page=${page}&pageSize=10`);
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, [search, page]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Supprimer cet élève ?')) {
      await api.delete(`/students/${id}`);
      fetchData();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher un élève..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border rounded-xl hover:bg-slate-50 transition-colors">
            <Filter size={18} /> Filtrer
          </button>
          <button 
            onClick={() => {}}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} /> Nouvel Élève
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 text-left">
              <th className="pb-4 font-semibold text-slate-600">Élève</th>
              <th className="pb-4 font-semibold text-slate-600">Email</th>
              <th className="pb-4 font-semibold text-slate-600">Classe</th>
              <th className="pb-4 font-semibold text-slate-600">Date de naissance</th>
              <th className="pb-4 font-semibold text-slate-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data?.items.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                      {student.firstName[0]}{student.lastName[0]}
                    </div>
                    <span className="font-medium text-slate-700">{student.firstName} {student.lastName}</span>
                  </div>
                </td>
                <td className="py-4 text-slate-500">{student.email}</td>
                <td className="py-4">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs font-semibold text-slate-600">
                    {student.className}
                  </span>
                </td>
                <td className="py-4 text-slate-500">
                  {new Date(student.birthDate).toLocaleDateString()}
                </td>
                <td className="py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDelete(student.id)}
                      className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-100">
        <p className="text-sm text-slate-500">
          Affichage de {data?.items.length} sur {data?.totalCount} résultats
        </p>
        <div className="flex gap-2">
          <button 
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
            className="p-2 border rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center px-4 font-medium">Page {page}</div>
          <button 
            disabled={page >= (data?.totalPages || 1)}
            onClick={() => setPage(p => p + 1)}
            className="p-2 border rounded-lg hover:bg-slate-50 disabled:opacity-50"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
