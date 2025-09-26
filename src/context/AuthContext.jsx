import {createContext, useContext, useState } from 'react'

import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

    const login = (username, password) => {
    // Aquí iría la lógica real de autenticación
    if (username === 'admin' && password === 'password') {
      setUser({ username })
      navigate('/buscador-usuarios')
    } else {
      alert('Credenciales inválidas')
    }

    const logout = () => {
      setUser(null)
      navigate('/login')
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )

  }

  const logout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext);
}
