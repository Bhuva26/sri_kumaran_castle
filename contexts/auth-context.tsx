"use client"

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import { apiClient, User } from '@/lib/api-client'

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  error: string | null
}

type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'REGISTER_FAILURE'; payload: string }
  | { type: 'LOAD_USER_START' }
  | { type: 'LOAD_USER_SUCCESS'; payload: User }
  | { type: 'LOAD_USER_FAILURE' }
  | { type: 'UPDATE_PROFILE'; payload: User }
  | { type: 'CLEAR_ERROR' }

const initialState: AuthState = {
  user: null,
  token: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
    case 'LOAD_USER_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      }

    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isLoading: false,
        isAuthenticated: true,
        error: null,
      }

    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        error: action.payload,
      }

    case 'LOAD_USER_SUCCESS':
      return {
        ...state,
        user: action.payload,
        isLoading: false,
        isAuthenticated: true,
        error: null,
      }

    case 'LOAD_USER_FAILURE':
      return {
        ...state,
        isLoading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        error: null,
      }

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      }

    case 'UPDATE_PROFILE':
      return {
        ...state,
        user: action.payload,
      }

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      }

    default:
      return state
  }
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>
  register: (userData: {
    name: string
    email: string
    password: string
    phone: string
  }) => Promise<void>
  logout: () => void
  updateProfile: (userData: Partial<{
    name: string
    phone: string
  }>) => Promise<void>
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>
  clearError: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Load user from token on mount
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      dispatch({ type: 'LOAD_USER_START' })
      apiClient.getCurrentUser()
        .then((response: any) => {
          dispatch({ type: 'LOAD_USER_SUCCESS', payload: response.data.user })
        })
        .catch((error) => {
          console.error('Failed to load user from stored token:', error)
          localStorage.removeItem('token')
          dispatch({ type: 'LOAD_USER_FAILURE' })
        })
    }
  }, [])

  const login = async (email: string, password: string) => {
    try {
      dispatch({ type: 'LOGIN_START' })
      
      // Demo authentication - accept any email/password
      const demoUsers = [
        { email: 'admin@hotel.com', password: 'admin123', role: 'admin', name: 'Admin User' },
        { email: 'staff@hotel.com', password: 'staff123', role: 'staff', name: 'Staff User' },
        { email: 'user@hotel.com', password: 'user123', role: 'user', name: 'Regular User' }
      ]
      
      // Add debugging
      console.log('Login attempt:', { email, password })
      console.log('Available users:', demoUsers)
      
      // Simple login - match by password only for easier testing
      const user = demoUsers.find(u => u.password === password)
      
      if (!user) {
        console.log('No user found with password:', password)
        dispatch({ type: 'LOGIN_FAILURE', payload: 'Invalid email or password' })
        throw new Error('Invalid email or password')
      }
      
      console.log('User found:', user)
      
      const token = 'demo-token-' + Date.now()
      
      // Store token
      localStorage.setItem('token', token)
      
      const userData: User = {
        _id: '1',
        email: user.email,
        name: user.name,
        role: user.role as 'admin' | 'staff' | 'user',
        phone: '+91 4286 123456',
        isVerified: true,
        preferences: {
          notifications: true,
          newsletter: false,
          language: 'en'
        },
        bookings: [],
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
      
      dispatch({ type: 'LOGIN_SUCCESS', payload: { user: userData, token } })
    } catch (error: any) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message || 'Login failed' })
      throw error
    }
  }

  const register = async (userData: {
    name: string
    email: string
    password: string
    phone: string
  }) => {
    try {
      dispatch({ type: 'REGISTER_START' })
      const response = await apiClient.register(userData)
      
      const { user, token } = response as any
      
      // Store token
      localStorage.setItem('token', token)
      
      dispatch({ type: 'REGISTER_SUCCESS', payload: { user, token } })
    } catch (error: any) {
      dispatch({ type: 'REGISTER_FAILURE', payload: error.message || 'Registration failed' })
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    dispatch({ type: 'LOGOUT' })
  }

  const updateProfile = async (userData: Partial<{
    name: string
    phone: string
  }>) => {
    try {
      const response = await apiClient.updateProfile(userData)
      dispatch({ type: 'UPDATE_PROFILE', payload: (response as any).data.user })
    } catch (error: any) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message || 'Profile update failed' })
      throw error
    }
  }

  const changePassword = async (currentPassword: string, newPassword: string) => {
    try {
      await apiClient.changePassword(currentPassword, newPassword)
    } catch (error: any) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message || 'Password change failed' })
      throw error
    }
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    clearError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Hook for protected routes
export function useRequireAuth() {
  const auth = useAuth()
  
  useEffect(() => {
    if (!auth.isAuthenticated && !auth.isLoading) {
      // Redirect to login or show login modal
      // You can implement this based on your routing strategy
      console.log('User not authenticated')
    }
  }, [auth.isAuthenticated, auth.isLoading])

  return auth
}
