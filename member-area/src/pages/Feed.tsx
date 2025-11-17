import { Heart, MessageCircle, Share2, Bookmark, TrendingUp } from 'lucide-react';
import { useState } from 'react';

interface Post {
  id: number;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: string;
  image?: string;
  likes: number;
  comments: number;
  timestamp: string;
  isLiked: boolean;
}

const samplePosts: Post[] = [
  {
    id: 1,
    author: {
      name: 'Maria Silva',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
      role: 'Membro Premium',
    },
    content:
      'Acabei de concluir o módulo 3! As técnicas ensinadas são incríveis e já estou vendo resultados. Obrigada pela qualidade do conteúdo! 🎉',
    likes: 24,
    comments: 8,
    timestamp: 'Há 2 horas',
    isLiked: false,
  },
  {
    id: 2,
    author: {
      name: 'João Santos',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joao',
      role: 'Membro',
    },
    content:
      'Alguém mais está tendo dificuldade com o exercício 5 do módulo 2? Gostaria de trocar ideias sobre as estratégias.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600',
    likes: 15,
    comments: 12,
    timestamp: 'Há 5 horas',
    isLiked: true,
  },
  {
    id: 3,
    author: {
      name: 'Ana Costa',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
      role: 'Moderadora',
    },
    content:
      '📢 Atenção pessoal! Amanhã teremos uma live especial às 20h com o instrutor principal. Preparem suas perguntas! Vai ser imperdível!',
    likes: 45,
    comments: 18,
    timestamp: 'Há 8 horas',
    isLiked: true,
  },
  {
    id: 4,
    author: {
      name: 'Carlos Mendes',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
      role: 'Membro Premium',
    },
    content:
      'Meus resultados após 30 dias aplicando as técnicas do curso. A transformação é real! Muito obrigado a toda equipe. 💪',
    image: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=600',
    likes: 67,
    comments: 23,
    timestamp: 'Há 1 dia',
    isLiked: false,
  },
];

export default function Feed() {
  const [posts, setPosts] = useState(samplePosts);
  const [newPost, setNewPost] = useState('');

  const toggleLike = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPost.trim()) {
      // Aqui você adicionaria a lógica para criar um novo post
      setNewPost('');
      alert('Post criado com sucesso!');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Feed</h1>
        <p className="text-gray-600">Veja as últimas atualizações da comunidade</p>
      </div>

      {/* Criar novo post */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleSubmitPost}>
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="No que você está pensando?"
            className="w-full border-2 border-gray-200 rounded-lg p-4 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none"
            rows={3}
          />
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Publicar
            </button>
          </div>
        </form>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-xl shadow-md p-6">
            {/* Cabeçalho do post */}
            <div className="flex items-start space-x-3 mb-4">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{post.author.name}</h3>
                <p className="text-sm text-gray-500">
                  {post.author.role} • {post.timestamp}
                </p>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <Bookmark className="w-5 h-5" />
              </button>
            </div>

            {/* Conteúdo */}
            <p className="text-gray-700 mb-4">{post.content}</p>

            {/* Imagem (se houver) */}
            {post.image && (
              <img
                src={post.image}
                alt="Post"
                className="w-full rounded-lg mb-4 max-h-96 object-cover"
              />
            )}

            {/* Ações */}
            <div className="flex items-center space-x-6 pt-4 border-t border-gray-100">
              <button
                onClick={() => toggleLike(post.id)}
                className={`flex items-center space-x-2 ${
                  post.isLiked ? 'text-red-500' : 'text-gray-500'
                } hover:text-red-500 transition`}
              >
                <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                <span className="text-sm font-medium">{post.likes}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition">
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm font-medium">{post.comments}</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition">
                <Share2 className="w-5 h-5" />
                <span className="text-sm font-medium">Compartilhar</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <TrendingUp className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-bold mb-1">Em alta na comunidade!</h3>
            <p className="text-orange-100">
              Participe das discussões e compartilhe seu progresso com outros membros.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
