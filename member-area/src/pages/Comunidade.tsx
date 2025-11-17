import { Users, MessageSquare, Award, Calendar, TrendingUp, Star } from 'lucide-react';

interface Member {
  id: number;
  name: string;
  avatar: string;
  role: string;
  points: number;
  status: 'online' | 'offline';
}

interface Discussion {
  id: number;
  title: string;
  author: string;
  replies: number;
  views: number;
  category: string;
  lastActivity: string;
}

const topMembers: Member[] = [
  {
    id: 1,
    name: 'Pedro Alves',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro',
    role: 'Moderador',
    points: 2845,
    status: 'online',
  },
  {
    id: 2,
    name: 'Julia Fernandes',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Julia',
    role: 'Membro Premium',
    points: 2156,
    status: 'online',
  },
  {
    id: 3,
    name: 'Roberto Lima',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto',
    role: 'Membro',
    points: 1923,
    status: 'offline',
  },
];

const recentDiscussions: Discussion[] = [
  {
    id: 1,
    title: 'Como otimizar minha rotina de estudos?',
    author: 'Carolina Santos',
    replies: 23,
    views: 156,
    category: 'Dúvidas',
    lastActivity: 'Há 15 min',
  },
  {
    id: 2,
    title: 'Compartilhando meu projeto final - Feedback welcome!',
    author: 'Lucas Oliveira',
    replies: 45,
    views: 289,
    category: 'Projetos',
    lastActivity: 'Há 1 hora',
  },
  {
    id: 3,
    title: 'Dicas de ferramentas complementares',
    author: 'Fernanda Costa',
    replies: 67,
    views: 512,
    category: 'Recursos',
    lastActivity: 'Há 2 horas',
  },
  {
    id: 4,
    title: 'Evento online - Sessão de networking',
    author: 'Administração',
    replies: 89,
    views: 734,
    category: 'Eventos',
    lastActivity: 'Há 3 horas',
  },
];

export default function Comunidade() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Comunidade</h1>
        <p className="text-gray-600">Conecte-se com outros membros</p>
      </div>

      {/* Estatísticas da comunidade */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <Users className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-3xl font-bold mb-1">1,247</p>
          <p className="text-sm text-blue-100">Membros Ativos</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <MessageSquare className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-3xl font-bold mb-1">3,482</p>
          <p className="text-sm text-green-100">Discussões</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <Award className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-3xl font-bold mb-1">892</p>
          <p className="text-sm text-purple-100">Projetos Compartilhados</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <Calendar className="w-8 h-8 mb-2 opacity-80" />
          <p className="text-3xl font-bold mb-1">24</p>
          <p className="text-sm text-orange-100">Eventos este mês</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Discussões recentes */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">Discussões Recentes</h2>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition">
              Nova Discussão
            </button>
          </div>

          {recentDiscussions.map((discussion) => (
            <div
              key={discussion.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1 hover:text-purple-600 transition">
                    {discussion.title}
                  </h3>
                  <p className="text-sm text-gray-600">por {discussion.author}</p>
                </div>
                <span className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full font-medium">
                  {discussion.category}
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <MessageSquare className="w-4 h-4" />
                  <span>{discussion.replies} respostas</span>
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span>{discussion.views} visualizações</span>
                </div>
                <span className="ml-auto text-xs">{discussion.lastActivity}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Membros em destaque */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Membros em Destaque</h2>
          <div className="bg-white rounded-xl shadow-md p-5 space-y-4">
            {topMembers.map((member, index) => (
              <div key={member.id} className="flex items-center space-x-3">
                <div className="relative flex-shrink-0">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-12 h-12 rounded-full"
                  />
                  {member.status === 'online' && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    {index === 0 && <Star className="w-4 h-4 text-yellow-500 fill-current" />}
                    <h4 className="font-semibold text-gray-800 text-sm truncate">
                      {member.name}
                    </h4>
                  </div>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-purple-600">{member.points}</p>
                  <p className="text-xs text-gray-500">pontos</p>
                </div>
              </div>
            ))}
          </div>

          {/* Eventos próximos */}
          <h2 className="text-xl font-bold text-gray-800 pt-4">Próximos Eventos</h2>
          <div className="bg-white rounded-xl shadow-md p-5 space-y-3">
            <div className="border-l-4 border-blue-500 pl-3">
              <h4 className="font-semibold text-gray-800 text-sm">Live com Especialista</h4>
              <p className="text-xs text-gray-600">Amanhã às 20:00</p>
            </div>
            <div className="border-l-4 border-green-500 pl-3">
              <h4 className="font-semibold text-gray-800 text-sm">Workshop Prático</h4>
              <p className="text-xs text-gray-600">Sexta-feira às 19:00</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-3">
              <h4 className="font-semibold text-gray-800 text-sm">Sessão de Q&A</h4>
              <p className="text-xs text-gray-600">Sábado às 15:00</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <Users className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-bold mb-1">Comunidade engajada e ativa!</h3>
            <p className="text-indigo-100">
              Participe, tire dúvidas, faça networking e cresça junto com outros membros.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
