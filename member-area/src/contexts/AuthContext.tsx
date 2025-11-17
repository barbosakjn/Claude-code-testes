import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  username: string;
  isAdmin: boolean;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Credenciais fixas para demonstração
const ADMIN_CREDENTIALS = {
  username: 'adminbarbosa',
  password: '123admin123',
};

const DEMO_USER_CREDENTIALS = {
  username: 'usuario',
  password: '123',
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Carregar usuário do localStorage se existir
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    // Verificar se é admin
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      const adminUser: User = {
        username: username,
        isAdmin: true,
        name: 'Administrador Barbosa',
        email: 'admin@barbosa.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return true;
    }

    // Verificar se é usuário demo
    if (username === DEMO_USER_CREDENTIALS.username && password === DEMO_USER_CREDENTIALS.password) {
      const regularUser: User = {
        username: username,
        isAdmin: false,
        name: 'Usuário Demo',
        email: 'usuario@demo.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
      };
      setUser(regularUser);
      localStorage.setItem('user', JSON.stringify(regularUser));
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
