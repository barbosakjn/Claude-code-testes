import { useAuth } from '../contexts/AuthContext';
import {
  Music,
  Video,
  FileText,
  Award,
  TrendingUp,
  Calendar,
  Clock,
  Star,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();

  const quickStats = [
    {
      title: 'Progresso do Curso',
      value: '75%',
      icon: TrendingUp,
      color: 'bg-blue-500',
      linkTo: '/videos',
    },
    {
      title: 'Áudios Disponíveis',
      value: '24',
      icon: Music,
      color: 'bg-purple-500',
      linkTo: '/audios',
    },
    {
      title: 'Vídeos Assistidos',
      value: '12/18',
      icon: Video,
      color: 'bg-green-500',
      linkTo: '/videos',
    },
    {
      title: 'Arquivos Baixados',
      value: '8',
      icon: FileText,
      color: 'bg-orange-500',
      linkTo: '/arquivos',
    },
  ];

  const recentContent = [
    {
      id: 1,
      type: 'video',
      title: 'Módulo 3 - Técnicas Avançadas',
      duration: '25:18',
      thumbnail: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=400',
    },
    {
      id: 2,
      type: 'audio',
      title: 'Meditação Guiada - Foco',
      duration: '15:30',
      thumbnail: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=400',
    },
    {
      id: 3,
      type: 'video',
      title: 'Masterclass Especial',
      duration: '45:22',
      thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Live com Especialista',
      date: 'Amanhã',
      time: '20:00',
    },
    {
      id: 2,
      title: 'Workshop Prático',
      date: 'Sexta-feira',
      time: '19:00',
    },
    {
      id: 3,
      title: 'Sessão de Q&A',
      date: 'Sábado',
      time: '15:00',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-white shadow-lg">
        <h1 className="text-3xl font-bold mb-2">
          Olá, {user?.name?.split(' ')[0] || 'Membro'}! 👋
        </h1>
        <p className="text-purple-100 mb-4">
          {user?.isAdmin
            ? 'Você tem acesso total ao sistema como administrador.'
            : 'Bem-vindo de volta! Continue de onde parou.'}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/videos"
            className="bg-white text-purple-600 px-6 py-2 rounded-lg font-semibold hover:bg-purple-50 transition"
          >
            Continuar Assistindo
          </Link>
          <Link
            to="/comunidade"
            className="bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-800 transition"
          >
            Ver Comunidade
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Link
              key={index}
              to={stat.linkTo}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg group-hover:scale-110 transition`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Continue de onde parou */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <Clock className="w-5 h-5 mr-2 text-purple-600" />
            Continue de onde parou
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentContent.map((content) => (
              <div
                key={content.id}
                className="group cursor-pointer rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                <div className="relative">
                  <img
                    src={content.thumbnail}
                    alt={content.title}
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <div className="bg-white rounded-full p-3">
                      {content.type === 'video' ? (
                        <Video className="w-6 h-6 text-purple-600" />
                      ) : (
                        <Music className="w-6 h-6 text-purple-600" />
                      )}
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                    {content.duration}
                  </div>
                </div>
                <div className="p-3 bg-gray-50">
                  <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                    {content.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar direita */}
        <div className="space-y-6">
          {/* Próximos eventos */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-purple-600" />
              Próximos Eventos
            </h3>
            <div className="space-y-3">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="border-l-4 border-purple-500 pl-3 py-2 hover:bg-purple-50 transition cursor-pointer rounded-r"
                >
                  <h4 className="font-semibold text-gray-800 text-sm">{event.title}</h4>
                  <div className="flex items-center space-x-2 text-xs text-gray-600 mt-1">
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conquistas */}
          <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl shadow-md p-6 text-white">
            <h3 className="font-bold mb-4 flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Suas Conquistas
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white bg-opacity-20 rounded-lg p-2">
                <span className="text-sm">🏆 Primeiro Login</span>
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="flex items-center justify-between bg-white bg-opacity-20 rounded-lg p-2">
                <span className="text-sm">📚 5 Vídeos Assistidos</span>
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="flex items-center justify-between bg-white bg-opacity-20 rounded-lg p-2">
                <span className="text-sm">💬 Primeira Postagem</span>
                <Star className="w-4 h-4 fill-current" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to action */}
      {user?.isAdmin && (
        <Link
          to="/admin"
          className="block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-1">👑 Painel do Administrador</h3>
              <p className="text-yellow-100">
                Acesse o painel completo de administração do sistema.
              </p>
            </div>
            <div className="text-4xl">→</div>
          </div>
        </Link>
      )}
    </div>
  );
}
