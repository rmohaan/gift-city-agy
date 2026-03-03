import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { ArrowLeft, CheckCircle2, Globe, FileText, Info, DollarSign } from "lucide-react"
import { notFound } from "next/navigation"
import { InvestForm } from "./InvestForm"

export default async function FundDetailsPage({ params }: { params: Promise<{ id: string, persona: string }> }) {
    const idParams = await params;
    const id = idParams.id;
    const { getDb } = await import('@/lib/db')
    const db = await getDb()
    const fund = db.funds.find((f: any) => f.id === id)

    const personaColors: Record<string, { badge: string, bg: string, text: string, btn: string, btnShadow: string }> = {
        nri: { badge: "bg-blue-50 text-blue-700", bg: "bg-blue-600/5", text: "text-blue-600", btn: "bg-blue-600 hover:bg-blue-700", btnShadow: "shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.23)]" },
        fii: { badge: "bg-emerald-50 text-emerald-700", bg: "bg-emerald-600/5", text: "text-emerald-600", btn: "bg-emerald-600 hover:bg-emerald-700", btnShadow: "shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] hover:shadow-[0_6px_20px_rgba(16,185,129,0.23)]" },
        lrs: { badge: "bg-purple-50 text-purple-700", bg: "bg-purple-600/5", text: "text-purple-600", btn: "bg-purple-600 hover:bg-purple-700", btnShadow: "shadow-[0_4px_14px_0_rgba(168,85,247,0.39)] hover:shadow-[0_6px_20px_rgba(168,85,247,0.23)]" },
        fif: { badge: "bg-amber-50 text-amber-700", bg: "bg-amber-600/5", text: "text-amber-600", btn: "bg-amber-600 hover:bg-amber-700", btnShadow: "shadow-[0_4px_14px_0_rgba(245,158,11,0.39)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.23)]" },
    }
    const colors = personaColors[idParams.persona] || personaColors.nri

    if (!fund) {
        return <div>Fund not found</div>
    }

    return (
        <div className="w-full max-w-7xl mx-auto animate-in fade-in duration-700">
            <Link href={`/dashboard/${idParams.persona}/funds`} className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-slate-900 mb-8 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Back to Funds
            </Link>

            <div className="grid md:grid-cols-4 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <Badge variant="secondary" className={`border-0 px-2.5 py-1 rounded-sm font-semibold text-[10px] uppercase tracking-wider ${colors.badge}`}>
                                {fund.type}
                            </Badge>
                            <Badge variant="outline" className="bg-white border-slate-200 text-slate-600 px-2.5 py-1 rounded-sm font-semibold text-[10px] uppercase tracking-wider shadow-sm">
                                {fund.risk} Risk
                            </Badge>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4 leading-tight">{fund.name}</h1>
                        <p className="text-base text-slate-500 leading-relaxed font-normal max-w-[90%]">{fund.description}</p>
                    </div>

                    <Card className="bg-white border-0 rounded-none shadow-none ring-0">
                        <CardHeader className="border-b border-slate-100 pb-2 pt-2 px-0 mx-6">
                            <CardTitle className="text-base font-bold text-slate-900 tracking-tight">Key Information</CardTitle>
                        </CardHeader>
                        <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-y-2 gap-x-4 text-sm px-6 py-2">
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Current NAV</div>
                                <div className="font-bold text-lg text-slate-900 tracking-tight">${fund.nav.toFixed(2)}</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Currency</div>
                                <div className="font-bold text-lg text-slate-900 flex items-center h-[28px]"><Globe className="w-4 h-4 mr-1.5 text-slate-400" /> {fund.currency}</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Min Investment</div>
                                <div className="font-bold text-lg text-slate-900 h-[28px] flex items-center">${fund.minimumInvestment.toLocaleString()}</div>
                            </div>
                            <div>
                                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Settlement</div>
                                <div className="font-bold text-lg text-slate-900 h-[28px] flex items-center">T+2 Days</div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="space-y-4 pt-6">
                        <h3 className="font-bold text-slate-900 flex items-center text-xs uppercase tracking-widest mb-4">
                            <Info className="w-4 h-4 mr-2 text-slate-400" /> Regulatory Overview
                        </h3>
                        <hr />
                        <div className="grid sm:grid-cols-2 gap-px bg-slate-100 border border-slate-100 mb-2">
                            <div className="flex items-start bg-white p-5"><CheckCircle2 className={`w-4 h-4 mr-3 mt-0.5 shrink-0 ${colors.text}`} /> <span className="text-sm text-slate-600 leading-relaxed">Tax-efficient structures under IFSCA regulations.</span></div>
                            <div className="flex items-start bg-white p-5"><CheckCircle2 className={`w-4 h-4 mr-3 mt-0.5 shrink-0 ${colors.text}`} /> <span className="text-sm text-slate-600 leading-relaxed">0% capital gains tax for non-residents.</span></div>
                            <div className="flex items-start bg-white p-5"><CheckCircle2 className={`w-4 h-4 mr-3 mt-0.5 shrink-0 ${colors.text}`} /> <span className="text-sm text-slate-600 leading-relaxed">Fully repatriable without onshore complexities.</span></div>
                            <div className="flex items-start bg-white p-5"><CheckCircle2 className={`w-4 h-4 mr-3 mt-0.5 shrink-0 ${colors.text}`} /> <span className="text-sm text-slate-600 leading-relaxed">No PAN/Aadhaar required for eligible investors.</span></div>
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 flex flex-col justify-end">
                    <Card className="bg-white border-0 shadow-[0_0_15px_rgba(0,0,0,0.02)] rounded-sm ring-1 ring-slate-100 overflow-hidden mb-2">
                        <CardHeader className={`pb-6 pt-7 border-b border-transparent ${colors.bg}`}>
                            <CardTitle className="text-base font-bold text-slate-900 tracking-tight">Invest Now</CardTitle>
                            <CardDescription className="text-slate-500 text-sm mt-1">Subscribe to {fund.name}</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-8 pb-4 px-6 relative">
                            {/* Visual separator line to match mockup if background doesn't provide enough contrast */}
                            <div className="absolute top-0 left-6 right-6 h-px bg-white border-t border-slate-100/50 -mt-px" />

                            <InvestForm
                                fundCurrency={fund.currency}
                                minimumInvestment={fund.minimumInvestment}
                                currentNav={fund.nav}
                                btnColorClass={colors.btn}
                                persona={idParams.persona as any}
                            />
                        </CardContent>
                        <CardFooter className="flex-col gap-4 pt-0 pb-8 px-6">
                            <p className="text-[10px] text-center text-slate-400 min-w-full leading-relaxed font-medium">
                                By subscribing, you agree to the <Link href="#" className="text-slate-600 hover:text-slate-900 underline transition-colors">Fund Prospectus</Link> & <Link href="#" className="text-slate-600 hover:text-slate-900 underline transition-colors">Terms</Link>.
                            </p>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </div>
    )
}
