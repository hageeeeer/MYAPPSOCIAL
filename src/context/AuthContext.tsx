import React, { createContext, useState } from 'react'

type User = {
    email: string
    name: string
    username: string
}

type PageProps = {
    token: string | null
    setToken: React.Dispatch<React.SetStateAction<string | null>>
    user: User | null
    setUser: React.Dispatch<React.SetStateAction<User | null>>
}

export const authContext = createContext<PageProps | null>(null)

export default function AuthContextProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(() => {
        return localStorage.getItem('userToken')
    })

    const [user, setUser] = useState<User | null>(() => {
        const savedData = localStorage.getItem('userData')
        if (!savedData) return null
        try {
            return JSON.parse(savedData) as User
        } catch {
            return null
        }
    })

    return (
        <authContext.Provider value={{ token, setToken, user, setUser }}>
            {children}
        </authContext.Provider>
    )
}