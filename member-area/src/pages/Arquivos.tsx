import { FileText, Download, Eye, File, FileSpreadsheet } from 'lucide-react';

interface FileItem {
  id: number;
  name: string;
  type: 'pdf' | 'doc' | 'xml' | 'xlsx';
  size: string;
  uploadDate: string;
  description: string;
}

const sampleFiles: FileItem[] = [
  {
    id: 1,
    name: 'Manual do Curso.pdf',
    type: 'pdf',
    size: '2.4 MB',
    uploadDate: '15/11/2024',
    description: 'Manual completo com todas as informações do curso',
  },
  {
    id: 2,
    name: 'Exercícios Práticos.pdf',
    type: 'pdf',
    size: '1.8 MB',
    uploadDate: '14/11/2024',
    description: 'Lista de exercícios para praticar os conceitos aprendidos',
  },
  {
    id: 3,
    name: 'Template de Projeto.docx',
    type: 'doc',
    size: '856 KB',
    uploadDate: '13/11/2024',
    description: 'Template editável para seus projetos',
  },
  {
    id: 4,
    name: 'Dados de Exemplo.xlsx',
    type: 'xlsx',
    size: '3.2 MB',
    uploadDate: '12/11/2024',
    description: 'Planilha com dados para análise e prática',
  },
  {
    id: 5,
    name: 'Configuração Sistema.xml',
    type: 'xml',
    size: '124 KB',
    uploadDate: '11/11/2024',
    description: 'Arquivo de configuração do sistema',
  },
  {
    id: 6,
    name: 'Certificado Digital.pdf',
    type: 'pdf',
    size: '456 KB',
    uploadDate: '10/11/2024',
    description: 'Seu certificado de conclusão',
  },
  {
    id: 7,
    name: 'Relatório Mensal.xlsx',
    type: 'xlsx',
    size: '2.1 MB',
    uploadDate: '09/11/2024',
    description: 'Template de relatório mensal',
  },
  {
    id: 8,
    name: 'Guia de Referência.pdf',
    type: 'pdf',
    size: '5.6 MB',
    uploadDate: '08/11/2024',
    description: 'Guia de referência rápida',
  },
];

const getFileIcon = (type: string) => {
  switch (type) {
    case 'pdf':
      return <FileText className="w-8 h-8 text-red-500" />;
    case 'doc':
      return <File className="w-8 h-8 text-blue-500" />;
    case 'xlsx':
      return <FileSpreadsheet className="w-8 h-8 text-green-500" />;
    case 'xml':
      return <FileText className="w-8 h-8 text-orange-500" />;
    default:
      return <File className="w-8 h-8 text-gray-500" />;
  }
};

const getFileColor = (type: string) => {
  switch (type) {
    case 'pdf':
      return 'bg-red-50 border-red-200';
    case 'doc':
      return 'bg-blue-50 border-blue-200';
    case 'xlsx':
      return 'bg-green-50 border-green-200';
    case 'xml':
      return 'bg-orange-50 border-orange-200';
    default:
      return 'bg-gray-50 border-gray-200';
  }
};

export default function Arquivos() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Arquivos</h1>
        <p className="text-gray-600">Downloads de materiais e documentos</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {sampleFiles.map((file) => (
          <div
            key={file.id}
            className={`${getFileColor(
              file.type
            )} border-2 rounded-xl p-4 hover:shadow-lg transition duration-300`}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">{getFileIcon(file.type)}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 mb-1">{file.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{file.description}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                  <span className="bg-white px-2 py-1 rounded">
                    {file.type.toUpperCase()}
                  </span>
                  <span>{file.size}</span>
                  <span>{file.uploadDate}</span>
                </div>
              </div>
              <div className="flex-shrink-0 flex space-x-2">
                <button className="bg-white hover:bg-gray-50 border-2 border-gray-200 text-gray-700 p-2 rounded-lg transition">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-lg transition">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <FileText className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-bold mb-1">Todos os arquivos em um só lugar!</h3>
            <p className="text-green-100">
              Acesse e baixe todos os materiais complementares do curso.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
