import { useState, useEffect, useCallback } from 'react'
import { api, User } from '../lib/api'

interface AuthState {
  user: User | null
  token: string | null
  loading: boolean
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: localStorage.getItem('token'),
    loading: true,
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      setState({ user: null, token: null, loading: false })
      return
    }

    api.getMe()
      .then(user => setState({ user, token, loading: false }))
      .catch(() => {
        localStorage.removeItem('token')
        setState({ user: null, token: null, loading: false })
      })
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const { token, user } = await api.login(email, password)
    localStorage.setItem('token', token)
    setState({ user, token, loading: false })
    return user
  }, [])

  const register = useCallback(async (name: string, email: string, password: string) => {
    const { token, user } = await api.register(name, email, password)
    localStorage.setItem('token', token)
    setState({ user, token, loading: false })
    return user
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    setState({ user: null, token: null, loading: false })
  }, [])

  const updateUser = useCallback((user: User) => {
    setState(s => ({ ...s, user }))
  }, [])

  return {
    user: state.user,
    token: state.token,
    loading: state.loading,
    isAuthenticated: !!state.user,
    login,
    register,
    logout,
    updateUser,
  }
}
