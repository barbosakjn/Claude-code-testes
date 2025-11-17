import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import {
  Users,
  FileText,
  Video,
  Settings,
  BarChart3,
  Shield,
  Activity,
  AlertCircle,
} from 'lucide-react';

export default function Admin() {
  const { user } = useAuth();

  // Redirecionar se não for admin
  if (!user?.isAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  const stats = [
    {
      title: 'Total de Usuários',
      value: '1,247',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Conteúdos Publicados',
      value: '342',
      change: '+8%',
      icon: FileText,
      color: 'bg-green-500',
    },
    {
      title: 'Horas de Vídeo',
      value: '1,280h',
      change: '+15%',
      icon: Video,
      color: 'bg-purple-500',
    },
    {
      title: 'Engajamento',
      value: '89%',
      change: '+5%',
      icon: Activity,
      color: 'bg-orange-500',
    },
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'Maria Silva',
      action: 'completou o Módulo 3',
      time: 'Há 5 minutos',
    },
    {
      id: 2,
      user: 'João Santos',
      action: 'fez upload de um projeto',
      time: 'Há 15 minutos',
    },
    {
      id: 3,
      user: 'Ana Costa',
      action: 'iniciou uma nova discussão',
      time: 'Há 30 minutos',
    },
    {
      id: 4,
      user: 'Carlos Mendes',
      action: 'ganhou certificado',
      time: 'Há 1 hora',
    },
  ];

  const pendingTasks = [
    {
      id: 1,
      task: 'Revisar 5 novos projetos enviados',
      priority: 'high',
    },
    {
      id: 2,
      task: 'Aprovar 3 discussões pendentes',
      priority: 'medium',
    },
    {
      id: 3,
      task: 'Atualizar conteúdo do módulo 4',
      priority: 'low',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Cabeçalho Admin */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center space-x-3">
          <Shield className="w-12 h-12" />
          <div>
            <h1 className="text-3xl font-bold mb-1">Painel do Administrador</h1>
            <p className="text-yellow-100">
              Bem-vindo, {user.name}! Você tem acesso total ao sistema.
            </p>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Atividades recentes */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-purple-600" />
              Atividades Recentes
            </h2>
            <button className="text-purple-600 hover:text-purple-700 text-sm font-semibold">
              Ver todas
            </button>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-0"
              >
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tarefas pendentes */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2 text-orange-600" />
            Tarefas Pendentes
          </h2>
          <div className="space-y-3">
            {pendingTasks.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-lg border-l-4 ${
                  item.priority === 'high'
                    ? 'bg-red-50 border-red-500'
                    : item.priority === 'medium'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm text-gray-800 flex-1">{item.task}</p>
                  <input type="checkbox" className="mt-1 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ações rápidas */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Ações Rápidas</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition group">
            <Users className="w-8 h-8 text-blue-600 mb-2 group-hover:scale-110 transition" />
            <span className="text-sm font-semibold text-gray-800">Gerenciar Usuários</span>
          </button>
          <button className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition group">
            <FileText className="w-8 h-8 text-green-600 mb-2 group-hover:scale-110 transition" />
            <span className="text-sm font-semibold text-gray-800">Adicionar Conteúdo</span>
          </button>
          <button className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition group">
            <BarChart3 className="w-8 h-8 text-purple-600 mb-2 group-hover:scale-110 transition" />
            <span className="text-sm font-semibold text-gray-800">Relatórios</span>
          </button>
          <button className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 rounded-xl transition group">
            <Settings className="w-8 h-8 text-orange-600 mb-2 group-hover:scale-110 transition" />
            <span className="text-sm font-semibold text-gray-800">Configurações</span>
          </button>
        </div>
      </div>

      {/* Gráfico de crescimento */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <BarChart3 className="w-5 h-5 mr-2 text-purple-600" />
          Crescimento de Usuários
        </h2>
        <div className="h-64 flex items-end justify-between space-x-2">
          {[65, 80, 75, 90, 85, 95, 100].map((height, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-gradient-to-t from-purple-500 to-purple-300 rounded-t-lg hover:from-purple-600 hover:to-purple-400 transition cursor-pointer"
                style={{ height: `${height}%` }}
              />
              <span className="text-xs text-gray-500 mt-2">
                {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
