"use client"

import { useAuth } from "@/contexts/auth-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, user } = useAuth()
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (mounted && (!isAuthenticated || !user)) {
            router.push("/login")
        }
    }, [mounted, isAuthenticated, user, router])

    if (!mounted || !isAuthenticated || !user) {
        return null
    }

    return (
        <div className="flex flex-col flex-1 pb-16 md:pb-0">
            <div className="mb-8 p-6 bg-secondary/30 rounded-2xl border border-border flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user.name}</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium bg-primary/10 text-primary w-fit px-2 py-0.5 rounded-full ring-1 ring-primary/20">Active Persona: {user.persona}</p>
                </div>
            </div>
            {children}
        </div>
    )
}
