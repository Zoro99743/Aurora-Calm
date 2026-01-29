import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export const AuthContext = createContext({
  user: null,
  token: null,
  login: async () => {},
  signup: async () => {},
  logout: async () => {}
});

const STORAGE_KEY = '@meditation/token';

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setToken(saved);
          api.defaults.headers.common.Authorization = `Bearer ${saved}`;
          try {
            const res = await api.get('/auth/me');
            setUser(res.data.user);
          } catch (err) {
            // Backend unavailable or token invalid - clear it
            console.log('Auth check failed:', err.message);
            setUser(null);
            setToken(null);
            await AsyncStorage.removeItem(STORAGE_KEY);
          }
        }
      } catch (err) {
        console.log('Bootstrap error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  const persistToken = async (t) => {
    setToken(t);
    api.defaults.headers.common.Authorization = `Bearer ${t}`;
    await AsyncStorage.setItem(STORAGE_KEY, t);
  };

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      setUser(res.data.user);
      await persistToken(res.data.token);
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Login failed. Check your connection.');
    }
  };

  const signup = async (payload) => {
    try {
      const res = await api.post('/auth/signup', payload);
      setUser(res.data.user);
      await persistToken(res.data.token);
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Signup failed. Check your connection.');
    }
  };

  const logout = async (callback) => {
    setUser(null);
    setToken(null);
    delete api.defaults.headers.common.Authorization;
    await AsyncStorage.removeItem(STORAGE_KEY);
    if (callback) callback();  // Execute the callback (e.g., navigation) after logout
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

