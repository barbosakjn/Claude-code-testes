import { useState } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import {
  Music,
  Video,
  FileText,
  Rss,
  Users,
  UserCircle,
  LogOut,
  Menu,
  X,
  Shield,
  Home,
} from 'lucide-react';

export default function MemberLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard', adminOnly: false },
    { path: '/audios', icon: Music, label: 'Áudios', adminOnly: false },
    { path: '/videos', icon: Video, label: 'Vídeos', adminOnly: false },
    { path: '/arquivos', icon: FileText, label: 'Arquivos', adminOnly: false },
    { path: '/feed', icon: Rss, label: 'Feed', adminOnly: false },
    { path: '/comunidade', icon: Users, label: 'Comunidade', adminOnly: false },
    { path: '/perfil', icon: UserCircle, label: 'Perfil', adminOnly: false },
  ];

  // Adicionar item de Admin apenas se o usuário for admin
  if (user?.isAdmin) {
    menuItems.push({
      path: '/admin',
      icon: Shield,
      label: 'Admin',
      adminOnly: true,
    });
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar para desktop */}
      <aside className="hidden md:flex md:flex-col md:fixed md:inset-y-0 md:w-64 bg-gradient-to-b from-purple-700 to-purple-900 text-white">
        <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
          {/* Logo/Header */}
          <div className="flex items-center flex-shrink-0 px-4 mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Music className="w-6 h-6 text-purple-700" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Área de Membros</h1>
              </div>
            </div>
          </div>

          {/* User info */}
          <div className="px-4 mb-6">
            <div className="flex items-center space-x-3 bg-white bg-opacity-10 rounded-lg p-3">
              <img
                src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                alt={user?.name}
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{user?.name}</p>
                <p className="text-xs text-purple-200 truncate">
                  {user?.isAdmin ? '👑 Admin' : 'Membro'}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition ${
                    active
                      ? 'bg-white text-purple-700'
                      : 'text-purple-100 hover:bg-white hover:bg-opacity-10'
                  } ${item.adminOnly ? 'border-2 border-yellow-400' : ''}`}
                >
                  <Icon className={`mr-3 h-5 w-5 ${active ? 'text-purple-700' : ''}`} />
                  {item.label}
                  {item.adminOnly && <span className="ml-auto text-xs">👑</span>}
                </Link>
              );
            })}
          </nav>

          {/* Logout button */}
          <div className="flex-shrink-0 px-2 pb-4">
            <button
              onClick={handleLogout}
              className="group flex items-center w-full px-3 py-3 text-sm font-medium rounded-lg text-purple-100 hover:bg-red-600 hover:text-white transition"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Sidebar mobile */}
      <div
        className={`md:hidden fixed inset-0 z-40 ${
          sidebarOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-gray-600 transition-opacity ${
            sidebarOpen ? 'opacity-75' : 'opacity-0'
          }`}
          onClick={() => setSidebarOpen(false)}
        />

        {/* Sidebar */}
        <aside
          className={`absolute inset-y-0 left-0 w-64 bg-gradient-to-b from-purple-700 to-purple-900 text-white transform transition-transform ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex-1 flex flex-col h-full pt-5 pb-4 overflow-y-auto">
            {/* Close button */}
            <div className="flex items-center justify-between px-4 mb-8">
              <h1 className="text-xl font-bold">Menu</h1>
              <button onClick={() => setSidebarOpen(false)}>
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* User info */}
            <div className="px-4 mb-6">
              <div className="flex items-center space-x-3 bg-white bg-opacity-10 rounded-lg p-3">
                <img
                  src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                  alt={user?.name}
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
                <div>
                  <p className="text-sm font-semibold">{user?.name}</p>
                  <p className="text-xs text-purple-200">
                    {user?.isAdmin ? '👑 Admin' : 'Membro'}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-2 space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition ${
                      active
                        ? 'bg-white text-purple-700'
                        : 'text-purple-100 hover:bg-white hover:bg-opacity-10'
                    } ${item.adminOnly ? 'border-2 border-yellow-400' : ''}`}
                  >
                    <Icon className={`mr-3 h-5 w-5 ${active ? 'text-purple-700' : ''}`} />
                    {item.label}
                    {item.adminOnly && <span className="ml-auto text-xs">👑</span>}
                  </Link>
                );
              })}
            </nav>

            {/* Logout button */}
            <div className="flex-shrink-0 px-2 pb-4">
              <button
                onClick={handleLogout}
                className="group flex items-center w-full px-3 py-3 text-sm font-medium rounded-lg text-purple-100 hover:bg-red-600 hover:text-white transition"
              >
                <LogOut className="mr-3 h-5 w-5" />
                Sair
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Main content */}
      <div className="md:pl-64 flex flex-col flex-1">
        {/* Top bar para mobile */}
        <div className="sticky top-0 z-10 md:hidden bg-white shadow-sm">
          <div className="flex items-center justify-between px-4 py-3">
            <button onClick={() => setSidebarOpen(true)} className="text-gray-600">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-bold text-gray-800">Área de Membros</h1>
            <div className="w-6" /> {/* Spacer */}
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
