import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Shield,
  Clock,
  CheckCircle,
  XCircle,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { session, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/admin/dashboard',
      color: 'from-brand-gold to-brand-bronze'
    },
    {
      name: 'Pending Warranties',
      icon: Clock,
      path: '/admin/warranties/pending',
      color: 'from-brand-gold to-brand-bronze'
    },
    {
      name: 'Approved Warranties',
      icon: CheckCircle,
      path: '/admin/warranties/approved',
      color: 'from-brand-gold to-brand-bronze'
    },
    {
      name: 'Rejected Warranties',
      icon: XCircle,
      path: '/admin/warranties/rejected',
      color: 'from-brand-gold to-brand-bronze'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-brand-dark">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-bronze/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(155,118,83,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(155,118,83,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-black/40 backdrop-blur-xl border-r border-brand-bronze/20 transition-all duration-300 z-50 ${
          sidebarOpen ? 'w-72' : 'w-20'
        }`}
      >
        {/* Logo Section */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-brand-bronze/20">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-brand-gold to-brand-bronze rounded-xl shadow-lg shadow-brand-gold/20">
                <Shield className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-white font-cinzel font-bold text-lg">Admin Panel</h1>
                <p className="text-brand-gold text-xs font-medium">Warranty Management</p>
              </div>
            </div>
          ) : (
            <div className="p-2 bg-gradient-to-br from-brand-gold to-brand-bronze rounded-xl shadow-lg shadow-brand-gold/20 mx-auto">
              <Shield className="w-6 h-6 text-black" />
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-brand-gold transition-colors lg:block hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                  isActive
                    ? `bg-gradient-to-r ${item.color} text-black shadow-lg`
                    : 'text-gray-400 hover:text-white hover:bg-brand-gold/10 border border-transparent hover:border-brand-bronze/30'
                }`}
              >
                <Icon className={`${sidebarOpen ? 'w-5 h-5' : 'w-6 h-6'} ${isActive ? 'text-black' : 'group-hover:text-brand-gold'} transition-colors`} />
                {sidebarOpen && (
                  <span className="font-semibold">{item.name}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent border-t border-brand-bronze/20">
          {sidebarOpen ? (
            <div className="mb-3 p-3 bg-gradient-to-br from-brand-bronze/10 to-transparent rounded-xl border border-brand-bronze/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-bronze flex items-center justify-center text-black font-bold text-sm shadow-lg">
                  {session?.user?.email?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">{session?.user?.email}</p>
                  <p className="text-brand-gold text-xs font-medium">Administrator</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-3 flex justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-brand-bronze flex items-center justify-center text-black font-bold text-sm shadow-lg">
                {session?.user?.email?.charAt(0).toUpperCase() || 'A'}
              </div>
            </div>
          )}
          <button
            onClick={async () => {
              await signOut();
              navigate('/admin/login');
            }}
            className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-white border border-red-500/20 hover:border-red-500/40 transition-all duration-300 group"
          >
            <LogOut className={`${sidebarOpen ? 'w-5 h-5' : 'w-6 h-6'} group-hover:scale-110 transition-transform`} />
            {sidebarOpen && <span className="font-semibold">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-20'}`}>
        {/* Top Bar */}
        <div className="h-20 bg-black/20 backdrop-blur-sm border-b border-brand-bronze/10 px-8 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-cinzel font-bold text-white">
              {menuItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
            </h2>
            <p className="text-gray-400 text-sm">Manage and monitor warranty applications</p>
          </div>

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Page Content */}
        <div className="p-8">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminLayout;