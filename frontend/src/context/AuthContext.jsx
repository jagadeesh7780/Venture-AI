import React, { createContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/api';
import {
  initChromeDB,
  saveUserToChromeDB,
  saveSessionToChromeDB,
  getActiveSessionFromChromeDB,
  clearSessionFromChromeDB,
} from '../services/chromeDatabase';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  const clearAuthSession = useCallback(async () => {
    try {
      await clearSessionFromChromeDB();
    } catch {
      // ignore IndexedDB cleanup issues
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  }, []);

  // Validate saved JWT session against the backend
  const checkAuth = useCallback(async () => {
    try {
      await initChromeDB().catch(() => null);

      let savedToken = localStorage.getItem('token');
      if (!savedToken) {
        const chromeSession = await getActiveSessionFromChromeDB().catch(() => null);
        if (chromeSession?.token && !chromeSession.token.startsWith('chrome_')) {
          savedToken = chromeSession.token;
          localStorage.setItem('token', savedToken);
          if (chromeSession.user) {
            localStorage.setItem('user', JSON.stringify(chromeSession.user));
          }
        }
      }

      if (!savedToken || savedToken.startsWith('chrome_')) {
        await clearAuthSession();
        return;
      }

      try {
        const userData = await authService.getMe();
        setUser(userData);
        setToken(savedToken);
        localStorage.setItem('user', JSON.stringify(userData));
      } catch (err) {
        const statusCode = err?.response?.status;
        if (statusCode === 401 || statusCode === 403) {
          await clearAuthSession();
        } else {
          // Temporary network or cold-start delay: preserve cached user profile until next request
          const savedUser = localStorage.getItem('user');
          if (savedUser) {
            setUser(JSON.parse(savedUser));
            setToken(savedToken);
          } else {
            await clearAuthSession();
          }
        }
      }
    } catch (err) {
      console.warn('Auth restoration error:', err);
    } finally {
      setLoading(false);
    }
  }, [clearAuthSession]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  /**
   * Log in user via secure JWT backend authentication (never stores plaintext password).
   */
  const login = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const backendData = await authService.login({ email: cleanEmail, password });
    const authenticatedUser = backendData.user;
    const accessToken = backendData.access_token;

    if (!authenticatedUser || !accessToken) {
      throw new Error('Authentication failed. Please try again.');
    }

    localStorage.setItem('token', accessToken);
    localStorage.setItem('user', JSON.stringify(authenticatedUser));
    setToken(accessToken);
    setUser(authenticatedUser);

    // Store non-sensitive profile metadata only (never store password)
    saveUserToChromeDB({
      id: authenticatedUser.id,
      email: authenticatedUser.email,
      full_name: authenticatedUser.full_name,
      last_login: new Date().toISOString(),
    }).catch(() => null);
    saveSessionToChromeDB(authenticatedUser, accessToken, null).catch(() => null);

    return authenticatedUser;
  };

  /**
   * Register new user account via secure JWT backend authentication.
   */
  const register = async (fullName, email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const backendData = await authService.register({
      full_name: fullName.trim(),
      email: cleanEmail,
      password,
    });
    const registeredUser = backendData.user;
    const accessToken = backendData.access_token;

    if (!registeredUser || !accessToken) {
      throw new Error('Registration could not be completed.');
    }

    localStorage.setItem('token', accessToken);
    localStorage.setItem('user', JSON.stringify(registeredUser));
    setToken(accessToken);
    setUser(registeredUser);

    saveUserToChromeDB({
      id: registeredUser.id,
      email: registeredUser.email,
      full_name: registeredUser.full_name,
      created_at: new Date().toISOString(),
    }).catch(() => null);
    saveSessionToChromeDB(registeredUser, accessToken, null).catch(() => null);

    return registeredUser;
  };

  /**
   * Log out user and clear stored session.
   */
  const logout = async () => {
    await clearAuthSession();
  };

  const value = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    loading,
    login,
    register,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
