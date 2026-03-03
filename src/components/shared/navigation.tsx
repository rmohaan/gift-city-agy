"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { BarChart3, Search, Clock, FileCheck } from "lucide-react"

export function Navigation() {
    const pathname = usePathname()

    // Extract persona from pathname, e.g. /dashboard/nri/funds -> nri
    const segments = pathname.split('/')
    const persona = segments[2] || 'nri' // default to nri if not found
    const basePath = `/dashboard/${persona}`

    const isInstitutional = persona === 'fii' || persona === 'fif'

    const tabs = [
        { name: "Portfolio", href: `${basePath}`, icon: BarChart3 },
        { name: "Funds", href: `${basePath}/funds`, icon: Search },
        { name: "Transactions", href: `${basePath}/transactions`, icon: Clock },
        {
            name: isInstitutional ? "Compliance" : "Onboarding",
            href: `${basePath}/onboarding`,
            icon: FileCheck
        },
    ]

    const personaColors: Record<string, { text: string, bg: string, fill: string }> = {
        nri: { text: "text-blue-600 dark:text-blue-400", bg: "bg-blue-600/10", fill: "fill-blue-600/10" },
        fii: { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-600/10", fill: "fill-emerald-600/10" },
        lrs: { text: "text-purple-600 dark:text-purple-400", bg: "bg-purple-600/10", fill: "fill-purple-600/10" },
        fif: { text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-600/10", fill: "fill-amber-600/10" },
    }

    const activeColors = personaColors[persona] || personaColors.nri

    return (
        <div className="w-full mb-6 border-b border-slate-200/80">
            <nav className="-mb-px flex space-x-6 overflow-x-auto no-scrollbar" aria-label="Tabs">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.href || (pathname.startsWith(`${basePath}/funds`) && tab.href === `${basePath}/funds` && pathname !== `${basePath}/funds`);
                    return (
                        <Link
                            key={tab.name}
                            href={tab.href}
                            className={cn(
                                "group inline-flex items-center py-4 border-b-2 font-medium text-sm transition-colors duration-200 whitespace-nowrap",
                                isActive
                                    ? cn("border-current", activeColors.text)
                                    : "border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300"
                            )}
                        >
                            <tab.icon className={cn("hidden sm:block h-4 w-4 mr-2", isActive ? cn(activeColors.text) : "text-slate-400 group-hover:text-slate-500")} />
                            <span>{tab.name}</span>
                        </Link>
                    )
                })}
            </nav>
        </div>
    )
}
