import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Audios from './pages/Audios';
import Videos from './pages/Videos';
import Arquivos from './pages/Arquivos';
import Feed from './pages/Feed';
import Comunidade from './pages/Comunidade';
import Perfil from './pages/Perfil';
import Admin from './pages/Admin';
import MemberLayout from './components/MemberLayout';

// Componente de rota protegida
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function App() {
  const { user } = useAuth();

  return (
    <Router>
      <Routes>
        {/* Rota de Login */}
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" replace /> : <Login />}
        />

        {/* Rotas protegidas com layout */}
        <Route
          element={
            <ProtectedRoute>
              <MemberLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/audios" element={<Audios />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/arquivos" element={<Arquivos />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/comunidade" element={<Comunidade />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/admin" element={<Admin />} />
        </Route>

        {/* Rota catch-all - redireciona para login ou dashboard */}
        <Route
          path="*"
          element={<Navigate to={user ? "/dashboard" : "/"} replace />}
        />
      </Routes>
    </Router>
  );
}

export default App;
