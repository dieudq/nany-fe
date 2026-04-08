import { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem('auth')
    return stored ? JSON.parse(stored) : null
  })

  const login = (role) => {
    const user = {
      id: Math.random(),
      email: `${role}@example.com`,
      name: role.charAt(0).toUpperCase() + role.slice(1),
      role: role,
    }
    localStorage.setItem('auth', JSON.stringify(user))
    setAuth(user)
  }

  const logout = () => {
    localStorage.removeItem('auth')
    setAuth(null)
  }

  return <AuthContext.Provider value={{ auth, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
