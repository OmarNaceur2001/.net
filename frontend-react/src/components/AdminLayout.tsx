import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Clock, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SidebarLink = ({ to, icon: Icon, label, active }: any) => (
  <Link
    to={to}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
      active ? "bg-blue-700 text-white" : "text-blue-100 hover:bg-blue-800"
    )}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

export const AdminLayout: React.FC = () => {
  const { logout, user } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(true);

  const menuItems = [
    { to: '/admin', icon: LayoutDashboard, label: 'Tableau de bord' },
    { to: '/admin/students', icon: Users, label: 'Élèves' },
    { to: '/admin/teachers', icon: GraduationCap, label: 'Enseignants' },
    { to: '/admin/classes', icon: BookOpen, label: 'Classes' },
    { to: '/admin/absences', icon: Clock, label: 'Absences' },
  ];

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className={cn(
        "bg-blue-900 text-white w-64 flex flex-col transition-all duration-300 overflow-hidden",
        !isOpen && "w-0"
      )}>
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-tight">EcoleManager</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {menuItems.map((item) => (
            <SidebarLink 
              key={item.to} 
              {...item} 
              active={location.pathname === item.to} 
            />
          ))}
        </nav>

        <div className="p-4 border-t border-blue-800">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-700 flex items-center justify-center font-bold">
              {user?.firstName[0]}
            </div>
            <div className="overflow-hidden">
              <p className="font-medium truncate">{user?.firstName} {user?.lastName}</p>
              <p className="text-xs text-blue-300 truncate">{user?.role}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-blue-100 hover:bg-blue-800 transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b flex items-center px-6 gap-4">
          <button onClick={() => setIsOpen(!isOpen)} className="text-slate-500 hover:text-slate-700">
            {isOpen ? <X /> : <Menu />}
          </button>
          <div className="h-6 w-px bg-slate-200" />
          <h2 className="font-semibold text-slate-800">
            {menuItems.find(m => m.to === location.pathname)?.label || 'Administration'}
          </h2>
        </header>
        
        <div className="flex-1 overflow-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
