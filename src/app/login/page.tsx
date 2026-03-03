"use client"

import { useAuth, User } from "@/contexts/auth-context"
import { useLoader } from "@/contexts/loader-context"
import { useState } from "react"
import { Building2, UserCircle, Users, Globe2, ArrowRight, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"

const PERSONA_CONFIG = [
    {
        id: "nri_1",
        persona: "NRI",
        name: "Arjun Patel",
        email: "arjun@example.com",
        title: "NRI Professional",
        desc: "US-based expat seeking tax-efficient Indian equity exposure.",
        icon: UserCircle,
        color: "from-blue-500/20 to-blue-500/0 border-blue-500/50 text-blue-500",
    },
    {
        id: "fii_1",
        persona: "FII",
        name: "Global Asset Mgmt",
        email: "institutional@gam.sg",
        title: "Foreign Institutional Investor",
        desc: "Singapore asset manager allocating $50M to Indian markets.",
        icon: Building2,
        color: "from-emerald-500/20 to-emerald-500/0 border-emerald-500/50 text-emerald-500",
    },
    {
        id: "lrs_1",
        persona: "LRS",
        name: "Riya Sharma",
        email: "riya@example.in",
        title: "Indian Resident (LRS)",
        desc: "Investing in global equities via the Liberalised Remittance Scheme.",
        icon: Globe2,
        color: "from-purple-500/20 to-purple-500/0 border-purple-500/50 text-purple-500",
    },
    {
        id: "fif_1",
        persona: "FIF",
        name: "Mehta Family Office",
        email: "invest@mehta.uk",
        title: "OCI Family Office",
        desc: "Multi-generational wealth management via Family Investment Fund.",
        icon: Users,
        color: "from-amber-500/20 to-amber-500/0 border-amber-500/50 text-amber-500",
    }
] as const

export default function LoginPage() {
    const { login } = useAuth()
    const { startLoading, stopLoading } = useLoader()
    const [selectedId, setSelectedId] = useState<string>("nri_1")

    const handleLogin = async () => {
        startLoading()
        // Simulate API authorization and identity confirmation
        await new Promise(res => setTimeout(res, 1500))
        stopLoading()

        const config = PERSONA_CONFIG.find(p => p.id === selectedId)
        if (config) {
            login({
                id: config.id,
                name: config.name,
                persona: config.persona as any,
                email: config.email,
            })
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] py-12">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4 tracking-tight">Select Test Persona</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Experience the 4 distinct user journeys from the PRD. Each persona has custom roles, permissions, and localized views tailored to their regulatory framework.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 cursor-pointer">
                    {PERSONA_CONFIG.map((p) => {
                        const Icon = p.icon
                        const isSelected = selectedId === p.id
                        return (
                            <div
                                key={p.id}
                                onClick={() => setSelectedId(p.id)}
                                className={cn(
                                    "relative p-6 rounded-2xl border-2 transition-all duration-300 overflow-hidden group",
                                    isSelected
                                        ? "border-primary shadow-lg shadow-primary/20 bg-primary/5"
                                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                                )}
                            >
                                <div className={cn(
                                    "absolute inset-0 bg-gradient-to-br opacity-20 transition-opacity",
                                    p.color,
                                    isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                )} />

                                <div className="relative z-10 flex items-start space-x-4">
                                    <div className={cn(
                                        "p-3 rounded-xl border bg-background",
                                        isSelected ? p.color : "border-border text-muted-foreground"
                                    )}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-lg">{p.title}</h3>
                                        <p className="text-sm text-foreground/80 font-medium mb-1">{p.name} · {p.email}</p>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                                    </div>
                                </div>
                                {isSelected && (
                                    <div className="absolute top-4 right-4 text-primary animate-in fade-in zoom-in">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

                <div className="flex justify-center">
                    <button
                        onClick={handleLogin}
                        className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-primary-foreground transition-all duration-200 bg-primary border border-transparent rounded-full hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-0.5"
                    >
                        Authenticate Profile
                        <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>
            </div>
        </div>
    )
}
