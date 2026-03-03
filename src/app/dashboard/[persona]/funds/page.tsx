import { Navigation } from "@/components/shared/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { TrendingUp, ShieldAlert, Globe } from "lucide-react"

export const dynamic = 'force-dynamic'

export default async function FundsPage({ params }: { params: Promise<{ persona: string }> }) {
    const resolvedParams = await params;
    const { getDb } = await import('@/lib/db')
    const db = await getDb()
    const funds = db.funds

    const personaColors: Record<string, { badge: string, border: string, btn: string }> = {
        nri: { badge: "bg-blue-50 text-blue-700 border-0", border: "ring-1 ring-slate-200 hover:ring-blue-500/50", btn: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm" },
        fii: { badge: "bg-emerald-50 text-emerald-700 border-0", border: "ring-1 ring-slate-200 hover:ring-emerald-500/50", btn: "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm" },
        lrs: { badge: "bg-purple-50 text-purple-700 border-0", border: "ring-1 ring-slate-200 hover:ring-purple-500/50", btn: "bg-purple-600 hover:bg-purple-700 text-white shadow-sm" },
        fif: { badge: "bg-amber-50 text-amber-700 border-0", border: "ring-1 ring-slate-200 hover:ring-amber-500/50", btn: "bg-amber-600 hover:bg-amber-700 text-white shadow-sm" },
    }
    const colors = personaColors[resolvedParams.persona] || personaColors.nri

    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in duration-500 pt-4 pb-8">
            <div className="flex flex-col mb-4 gap-1">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Fund Discovery</h1>
                <p className="text-slate-500 text-sm">Browse and discover regulated GIFT City mutual funds.</p>
            </div>

            <Navigation />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {funds.map((fund: any) => (
                    <Card key={fund.id} className={`flex flex-col bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.04),0_2px_4px_rgba(0,0,0,0.02)] hover:-translate-y-1 transition-all duration-300 rounded-xl overflow-hidden ${colors.border}`}>
                        <CardHeader className="pt-6">
                            <div className="flex justify-between items-start mb-3 gap-3 w-full">
                                <div className="min-w-0 flex-1">
                                    <Badge variant="secondary" className={`px-2.5 py-1 rounded-md font-medium text-[11px] uppercase tracking-wider ${colors.badge} whitespace-normal text-left leading-snug break-words inline-block w-fit max-w-full`}>
                                        {fund.type}
                                    </Badge>
                                </div>
                                <div className="flex items-center shrink-0 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-sm ml-auto">
                                    <Globe className="w-3.5 h-3.5 mr-1.5 shrink-0 text-slate-400" />
                                    {fund.currency}
                                </div>
                            </div>
                            <CardTitle className="text-xl font-bold text-slate-900 leading-tight tracking-tight line-clamp-2">{fund.name}</CardTitle>
                            <CardDescription className="line-clamp-3 mt-2 text-sm text-slate-500 leading-relaxed">
                                {fund.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="mt-auto pb-6">
                            <div className="flex items-center gap-8 mt-4 pt-4 border-t border-slate-100">
                                <div>
                                    <div className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 flex items-center">
                                        <TrendingUp className="w-3.5 h-3.5 mr-1" /> NAV
                                    </div>
                                    <div className="font-semibold text-slate-900 tracking-tight">${fund.nav.toFixed(2)}</div>
                                </div>
                                <div>
                                    <div className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-1 flex items-center">
                                        <ShieldAlert className="w-3.5 h-3.5 mr-1" /> Risk
                                    </div>
                                    <div className="font-semibold text-slate-900">{fund.risk}</div>
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-slate-50/50 border-t border-slate-100 p-5 mt-auto">
                            <div className="flex w-full items-center justify-between">
                                <div className="text-xs text-slate-500 flex flex-col">
                                    <span className="mb-0.5 uppercase tracking-wider font-medium text-[10px]">Min Investment</span>
                                    <strong className="text-slate-900 text-base font-semibold tracking-tight">${fund.minimumInvestment.toLocaleString()}</strong>
                                </div>
                                <Button asChild size="sm" className={`font-medium rounded-lg px-5 transition-all ${colors.btn}`}>
                                    <Link href={`/dashboard/${resolvedParams.persona}/funds/${fund.id}`}>Invest Now</Link>
                                </Button>
                            </div>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
