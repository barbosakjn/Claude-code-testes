import { Music, Play, Pause, Download } from 'lucide-react';
import { useState } from 'react';

interface Audio {
  id: number;
  title: string;
  artist: string;
  duration: string;
  url: string;
  thumbnail: string;
}

const sampleAudios: Audio[] = [
  {
    id: 1,
    title: 'Meditação Guiada - Relaxamento',
    artist: 'Instrutor Principal',
    duration: '15:30',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=400',
  },
  {
    id: 2,
    title: 'Aula de Mindfulness',
    artist: 'Especialista em Yoga',
    duration: '22:45',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400',
  },
  {
    id: 3,
    title: 'Podcast - Desenvolvimento Pessoal',
    artist: 'Coach Motivacional',
    duration: '45:12',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400',
  },
  {
    id: 4,
    title: 'Sons da Natureza para Concentração',
    artist: 'Relaxamento Premium',
    duration: '60:00',
    url: '#',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
  },
];

export default function Audios() {
  const [playing, setPlaying] = useState<number | null>(null);

  const togglePlay = (id: number) => {
    setPlaying(playing === id ? null : id);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Áudios</h1>
        <p className="text-gray-600">Ouça nossos conteúdos em áudio</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sampleAudios.map((audio) => (
          <div
            key={audio.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <div className="flex">
              <div className="w-32 h-32 flex-shrink-0">
                <img
                  src={audio.thumbnail}
                  alt={audio.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{audio.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{audio.artist}</p>
                  <p className="text-xs text-gray-500">{audio.duration}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => togglePlay(audio.id)}
                    className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full transition"
                  >
                    {playing === audio.id ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>
                  <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-full transition">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <Music className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-bold mb-1">Mais conteúdos em breve!</h3>
            <p className="text-purple-100">
              Estamos sempre adicionando novos áudios para você. Fique ligado!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
