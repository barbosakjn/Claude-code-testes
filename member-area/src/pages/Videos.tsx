import { Video, Play, Clock, Eye } from 'lucide-react';

interface VideoItem {
  id: number;
  title: string;
  description: string;
  duration: string;
  views: string;
  thumbnail: string;
  videoUrl: string;
}

const sampleVideos: VideoItem[] = [
  {
    id: 1,
    title: 'Introdução ao Curso',
    description: 'Aprenda os fundamentos básicos neste vídeo introdutório.',
    duration: '12:34',
    views: '1.2k',
    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600',
    videoUrl: '#',
  },
  {
    id: 2,
    title: 'Módulo 1 - Conceitos Avançados',
    description: 'Aprofunde seus conhecimentos com técnicas avançadas.',
    duration: '25:18',
    views: '856',
    thumbnail: 'https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=600',
    videoUrl: '#',
  },
  {
    id: 3,
    title: 'Prática Guiada - Exercícios',
    description: 'Pratique com exercícios guiados passo a passo.',
    duration: '18:45',
    views: '2.1k',
    thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600',
    videoUrl: '#',
  },
  {
    id: 4,
    title: 'Masterclass Especial',
    description: 'Aula especial com convidado expert no assunto.',
    duration: '45:22',
    views: '3.4k',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600',
    videoUrl: '#',
  },
  {
    id: 5,
    title: 'Casos de Sucesso',
    description: 'Conheça histórias inspiradoras de alunos que alcançaram resultados.',
    duration: '20:10',
    views: '1.8k',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600',
    videoUrl: '#',
  },
  {
    id: 6,
    title: 'Q&A - Perguntas e Respostas',
    description: 'Respostas para as dúvidas mais frequentes da comunidade.',
    duration: '32:55',
    views: '992',
    thumbnail: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600',
    videoUrl: '#',
  },
];

export default function Videos() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Vídeos</h1>
        <p className="text-gray-600">Assista aos nossos conteúdos em vídeo</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleVideos.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group cursor-pointer"
          >
            <div className="relative">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <div className="bg-white rounded-full p-4">
                  <Play className="w-8 h-8 text-purple-600" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-800 mb-2 line-clamp-1">
                {video.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {video.description}
              </p>
              <div className="flex items-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{video.views} visualizações</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{video.duration}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <Video className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-bold mb-1">Novos vídeos toda semana!</h3>
            <p className="text-blue-100">
              Não perca nossos lançamentos. Ative as notificações para ser avisado.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
