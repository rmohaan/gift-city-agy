"use client"

import Link from "next/link"
import { Building2, Globe, LogOut, User } from "lucide-react"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { useAuth } from "@/contexts/auth-context"

export function Header() {
    const { user, isAuthenticated, logout } = useAuth()

    return (
        <header className="sticky top-0 z-50 w-full border-b backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center mx-auto px-4 md:px-8">
                <Link href="/" className="flex items-center space-x-2 transition-transform hover:scale-105">
                    <Building2 className="h-6 w-6 text-primary" />
                    <span className="hidden md:inline-block font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">GIFT City Mutual Funds</span>
                </Link>
                <div className="flex flex-1 items-center justify-end space-x-4">
                    <ThemeToggle />
                    <nav className="flex items-center space-x-2 border rounded-full px-3 py-1 bg-secondary/50">
                        <Globe className="h-4 w-4 text-muted-foreground mr-1" />
                        <span className="text-sm font-medium">USD</span>
                    </nav>

                    {isAuthenticated && user ? (
                        <div className="flex items-center space-x-4 ml-4 pl-4 border-l">
                            <div className="hidden md:flex flex-col items-end">
                                <span className="text-sm font-medium leading-none">{user.name}</span>
                                <span className="text-xs text-muted-foreground">{user.persona}</span>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center justify-center w-8 h-8 rounded-full bg-destructive/10 border border-destructive/20 text-destructive hover:bg-destructive/20 transition-colors"
                                title="Logout"
                            >
                                <LogOut className="h-4 w-4" />
                                <span className="sr-only">Logout</span>
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className="flex items-center space-x-2 text-sm font-medium hover:text-primary transition-colors ml-4 pl-4 border-l">
                            <span>Login</span>
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors">
                                <User className="h-4 w-4" />
                            </div>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    )
}

