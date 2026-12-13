import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [session, setSession] = useState(() => JSON.parse(localStorage.getItem('session')))

    const login = async (email, password) => {
        const API = import.meta.env.VITE_API_URL
        let data

        if (API) {
            const res = await fetch(`${API}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            })
            if (!res.ok) throw new Error('Invalid email or password')
            data = await res.json() // expects { token, user }
        } else {
            // Mock authentication (demo password: toys123)
            if (password !== 'toys123' || !email) throw new Error('Invalid email or password')
            data = { token: 'mock-token-' + Date.now(), user: { email } }
        }

        localStorage.setItem('session', JSON.stringify(data))
        setSession(data)
    }

    const logout = () => {
        localStorage.removeItem('session')
        setSession(null)
    }

    return (
        <AuthContext.Provider value={{ user: session?.user ?? null, token: session?.token, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)