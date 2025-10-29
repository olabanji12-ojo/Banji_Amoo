import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import axios from 'axios';
import API_BASE_URL from '../Contexts/baseUrl'
interface User {
  id: string;
  email: string;
  role: 'car_owner' | 'business_owner' | 'worker' | 'business_admin' | '';
  account_type: 'car_owner' | 'car_wash' | '';
}

interface AuthContextType {
  user: User | null;
  login: (response: { user: User }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        if (
          parsedUser.id &&
          parsedUser.email &&
          ['car_owner', 'business_owner', 'worker', 'business_admin'].includes(parsedUser.role) &&
          ['car_owner', 'car_wash', ''].includes(parsedUser.account_type)
        ) {
          setUser(parsedUser);
        } else {
          localStorage.removeItem('user');
          navigate('/login');
        }
      } catch (error) {
        console.error('Error loading user:', error);
        localStorage.removeItem('user');
        navigate('/login');
      }
    }
  }, [navigate]);

  const login = (response: { user: User }) => {
    try {
      setUser(response.user);
      localStorage.setItem('user', JSON.stringify(response.user));
      navigate(
        response.user.role === 'car_owner' ? '/dashboard' :
        response.user.role === 'business_owner' ? '/post-onboarding' :
        response.user.role === 'worker' ? '/worker/dashboard' :
        '/admin/dashboard'
      );
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error('Failed to save session.');
    }
  };

  const logout = async () => {
    try {
      await axios.post(`${API_BASE_URL}/logout`, {}, { withCredentials: true });
      setUser(null);
      localStorage.removeItem('user');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to log out.');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;

}