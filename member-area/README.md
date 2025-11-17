# Área de Membros - WebApp

Sistema completo de área de membros com autenticação, múltiplas seções de conteúdo e painel administrativo.

## Características

### Autenticação
- Sistema de login seguro
- Suporte para usuários regulares e administradores
- Sessão persistente com localStorage
- Rotas protegidas

### Páginas Disponíveis

1. **Dashboard** - Visão geral com estatísticas e atalhos rápidos
2. **Áudios** - Biblioteca de conteúdos em áudio com player
3. **Vídeos** - Galeria de vídeos com preview e duração
4. **Arquivos** - Downloads de PDFs, XMLs, DOCs e planilhas
5. **Feed** - Timeline social para interação entre membros
6. **Comunidade** - Fórum de discussões e eventos
7. **Perfil** - Edição de informações pessoais do usuário
8. **Admin** - Painel administrativo (apenas para admins)

### Interface

- Design moderno e responsivo
- Sidebar com navegação intuitiva
- Cores gradientes e animações suaves
- Compatível com desktop e mobile
- Ícones do Lucide React

## Tecnologias

- **React 18** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool moderna e rápida
- **React Router DOM** - Roteamento
- **Tailwind CSS** - Estilização
- **Lucide React** - Ícones

## Credenciais de Acesso

### Administrador
```
Usuário: adminbarbosa
Senha: 123admin123
```
*Acesso completo incluindo painel de administração*

### Usuário Regular
```
Usuário: usuario
Senha: 123
```
*Acesso às funcionalidades de membro*

## Instalação e Uso

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Passos

1. **Clone o repositório**
```bash
git clone <seu-repositorio>
cd member-area
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto em desenvolvimento**
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

4. **Build para produção**
```bash
npm run build
```

5. **Preview da build**
```bash
npm run preview
```

## Estrutura do Projeto

```
member-area/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   └── MemberLayout.tsx # Layout principal com sidebar
│   ├── contexts/            # Contexts do React
│   │   └── AuthContext.tsx  # Gerenciamento de autenticação
│   ├── pages/               # Páginas da aplicação
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Audios.tsx
│   │   ├── Videos.tsx
│   │   ├── Arquivos.tsx
│   │   ├── Feed.tsx
│   │   ├── Comunidade.tsx
│   │   ├── Perfil.tsx
│   │   └── Admin.tsx
│   ├── App.tsx              # Configuração de rotas
│   ├── main.tsx             # Ponto de entrada
│   └── index.css            # Estilos globais
├── public/                  # Arquivos públicos
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Funcionalidades Detalhadas

### Sistema de Autenticação
- Login com validação de credenciais
- Diferenciação automática entre admin e usuário comum
- Logout com limpeza de sessão
- Redirecionamento automático baseado no status de autenticação

### Painel Admin (Exclusivo)
Visível apenas para usuários com credenciais de administrador:
- Dashboard com estatísticas em tempo real
- Visualização de atividades recentes
- Gestão de tarefas pendentes
- Ações rápidas para gerenciamento
- Gráficos de crescimento
- Destaque visual com ícone de coroa 👑

### Página de Perfil
- Visualização de informações do usuário
- Edição de dados pessoais
- Upload de avatar (placeholder)
- Estatísticas de progresso
- Conquistas e badges
- Alteração de senha (placeholder)

### Conteúdos Multimídia
- **Áudios**: Player com controles, thumbnails e downloads
- **Vídeos**: Grid responsivo com preview e informações
- **Arquivos**: Organização por tipo (PDF, DOC, XML, XLSX)

### Social
- **Feed**: Criação e interação com posts
- **Comunidade**: Discussões, membros em destaque, eventos

## Customização

### Cores
As cores principais podem ser alteradas no arquivo `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: '#sua-cor',
      // ...
    }
  }
}
```

### Adicionar Novos Usuários
Edite o arquivo `src/contexts/AuthContext.tsx` na função `login()`.

### Adicionar Novas Páginas
1. Crie o componente em `src/pages/`
2. Adicione a rota em `src/App.tsx`
3. Adicione o item no menu em `src/components/MemberLayout.tsx`

## Deploy

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Faça upload da pasta dist/
```

### Servidor próprio
```bash
npm run build
# Sirva a pasta dist/ com nginx, apache, etc.
```

## Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Compila para produção
- `npm run preview` - Preview da build de produção
- `npm run lint` - Executa o linter

## Melhorias Futuras

- [ ] Integração com backend real
- [ ] Upload real de avatares
- [ ] Player de vídeo funcional
- [ ] Sistema de notificações
- [ ] Chat em tempo real
- [ ] Gamificação completa
- [ ] Certificados digitais
- [ ] Sistema de pagamentos
- [ ] API REST
- [ ] Testes automatizados

## Licença

MIT

## Suporte

Para dúvidas e suporte, entre em contato através do email ou abra uma issue no repositório.

---

Desenvolvido com React + TypeScript + Vite + Tailwind CSS
