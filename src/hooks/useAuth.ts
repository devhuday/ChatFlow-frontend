import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/api';

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!localStorage.getItem('jwt_token'));
  const navigate = useNavigate();

  const login = async (email: string, pass: string): Promise<boolean> => {
    try {
      const data = await api.login(email, pass);
      if (data.token) {
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('user_name', data.user?.name || 'Usuario');
        localStorage.setItem('user_email', data.user?.email || email);
        
        window.dispatchEvent(new Event('auth_updated'));
        setIsAuthenticated(true);
        navigate('/dashboard');
        return true;
      }
      throw new Error('No se recibió el token del servidor');
    } catch (error) {
      console.error('Error conectando al backend:', error);
      return false;
    }
  };

  const signUp = async (name: string, email: string, pass: string): Promise<boolean> => {
    try {
      const data = await api.register(name, email, pass);
      if (data.token) {
        localStorage.setItem('jwt_token', data.token);
        localStorage.setItem('user_name', data.user?.name || name);
        localStorage.setItem('user_email', data.user?.email || email);
        
        window.dispatchEvent(new Event('auth_updated'));
        setIsAuthenticated(true);
        navigate('/dashboard');
        return true;
      }
      throw new Error('No se recibió el token del servidor');
    } catch (error) {
      console.error('Error conectando al backend:', error);
      return false;
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    window.dispatchEvent(new Event('auth_updated'));
    setIsAuthenticated(false);
    navigate('/login');
  }, [navigate]);

  return { isAuthenticated, login, signUp, logout };
}