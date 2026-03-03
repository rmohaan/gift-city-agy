"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"
import { useRouter } from "next/navigation"

export type Persona = "NRI" | "FII" | "LRS" | "FIF"

export interface User {
    id: string
    name: string
    persona: Persona
    email: string
}

interface AuthContextType {
    user: User | null
    login: (user: User) => void
    logout: () => void
    isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const router = useRouter()

    const login = (newUser: User) => {
        setUser(newUser)
        router.push(`/dashboard/${newUser.persona.toLowerCase()}`)
    }

    const logout = () => {
        setUser(null)
        router.push("/login")
    }

    return (
        <AuthContext.Provider
            value={{ user, login, logout, isAuthenticated: !!user }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}
