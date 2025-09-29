import React, {createContext, useContext, useEffect, ReactNode} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {RootState, AppDispatch} from '../store';
import {User} from '../types';
import {loginSuccess, loginFailure, logout, setLoading} from '../store/slices/authSlice';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logoutUser: () => Promise<void>;
  clearError: () => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: 'customer' | 'branch_owner' | 'super_admin';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
  const dispatch = useDispatch<AppDispatch>();
  const {user, isLoading, isAuthenticated, error} = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    checkAuthState();
  }, []);

  const checkAuthState = async () => {
    try {
      dispatch(setLoading(true));
      const [token, userData] = await Promise.all([
        AsyncStorage.getItem('authToken'),
        AsyncStorage.getItem('userData'),
      ]);

      if (token && userData) {
        const user = JSON.parse(userData);
        dispatch(loginSuccess(user));
      } else {
        dispatch(loginFailure());
      }
    } catch (error) {
      console.error('Error checking auth state:', error);
      dispatch(loginFailure());
    } finally {
      dispatch(setLoading(false));
    }
  };

  const login = async (email: string, password: string) => {
    try {
      dispatch(setLoading(true));
      dispatch({type: 'auth/clearError'});

      // TODO: Replace with actual API call
      const response = await mockLoginAPI(email, password);

      if (response.success) {
        const {user, token} = response.data;

        // Store in AsyncStorage
        await Promise.all([
          AsyncStorage.setItem('authToken', token),
          AsyncStorage.setItem('userData', JSON.stringify(user)),
        ]);

        dispatch(loginSuccess(user));
      } else {
        dispatch(loginFailure(response.message));
      }
    } catch (error) {
      console.error('Login error:', error);
      dispatch(loginFailure('Login failed. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const register = async (userData: RegisterData) => {
    try {
      dispatch(setLoading(true));
      dispatch({type: 'auth/clearError'});

      // TODO: Replace with actual API call
      const response = await mockRegisterAPI(userData);

      if (response.success) {
        const {user, token} = response.data;

        // Store in AsyncStorage
        await Promise.all([
          AsyncStorage.setItem('authToken', token),
          AsyncStorage.setItem('userData', JSON.stringify(user)),
        ]);

        dispatch(loginSuccess(user));
      } else {
        dispatch(loginFailure(response.message));
      }
    } catch (error) {
      console.error('Register error:', error);
      dispatch(loginFailure('Registration failed. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutUser = async () => {
    try {
      // TODO: Call logout API if needed
      await AsyncStorage.multiRemove(['authToken', 'userData']);
      dispatch(logout());
    } catch (error) {
      console.error('Logout error:', error);
      dispatch(logout());
    }
  };

  const clearError = () => {
    dispatch({type: 'auth/clearError'});
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated,
    error,
    login,
    register,
    logoutUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock API functions (replace with actual API calls)
const mockLoginAPI = async (email: string, password: string) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock successful login
  if (email === 'customer@test.com' && password === 'password') {
    return {
      success: true,
      data: {
        user: {
          id: '1',
          email: 'customer@test.com',
          name: 'John Customer',
          role: 'customer' as const,
          phone: '+1234567890',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token',
      },
    };
  }

  return {
    success: false,
    message: 'Invalid credentials',
  };
};

const mockRegisterAPI = async (userData: RegisterData) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock successful registration
  return {
    success: true,
    data: {
      user: {
        id: Date.now().toString(),
        email: userData.email,
        name: userData.name,
        role: userData.role,
        phone: userData.phone,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      token: 'mock-jwt-token',
    },
  };
};
