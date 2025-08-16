import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

// Tipos
type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  points: number;
  level: number;
  experience: number;
  nextLevelExp: number;
  completedChallenges: number;
  rank: number;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
};

// Contexto
export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Provedor
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Verificar autenticação ao carregar
  useEffect(() => {
    const loadUserFromStorage = async () => {
      try {
        // Simulando carregamento do usuário do localStorage
        const storedUser = localStorage.getItem('codeMaestroUser');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Erro ao carregar usuário:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUserFromStorage();
  }, []);

  // Função de login
  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      // Simulando requisição de login
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Dados mockados do usuário - em uma aplicação real, isso viria da API
      const mockUser: User = {
        id: '1',
        name: 'Usuário de Teste',
        email,
        avatar: 'UT',
        points: 920,
        level: 8,
        experience: 2750,
        nextLevelExp: 3500,
        completedChallenges: 18,
        rank: 7,
      };

      // Salvar no estado e no localStorage
      setUser(mockUser);
      localStorage.setItem('codeMaestroUser', JSON.stringify(mockUser));
      
      // Redirecionar para a página inicial
      navigate('/');
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      throw new Error('Falha na autenticação. Verifique suas credenciais.');
    } finally {
      setIsLoading(false);
    }
  };

  // Função de logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('codeMaestroUser');
    navigate('/login');
  };

  // Atualizar dados do usuário
  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('codeMaestroUser', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para usar o contexto
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
