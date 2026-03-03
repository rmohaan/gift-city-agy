import { Navigation } from "@/components/shared/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export const dynamic = 'force-dynamic'

export default async function TransactionsPage({ params }: { params: Promise<{ persona: string }> }) {
    const resolvedParams = await params;
    const { getDb } = await import('@/lib/db')
    const db = await getDb()
    const personaId = `${resolvedParams.persona}_1`
    const allTransactions = db.transactions || []
    const transactions = allTransactions.filter((t: any) => t.userId === personaId)

    const personaColors: Record<string, { badge: string, border: string, bg: string }> = {
        nri: { badge: "bg-blue-50 text-blue-700 hover:bg-blue-50 border-0", border: "border-blue-500/20", bg: "hover:bg-slate-50/50" },
        fii: { badge: "bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0", border: "border-emerald-500/20", bg: "hover:bg-slate-50/50" },
        lrs: { badge: "bg-purple-50 text-purple-700 hover:bg-purple-50 border-0", border: "border-purple-500/20", bg: "hover:bg-slate-50/50" },
        fif: { badge: "bg-amber-50 text-amber-700 hover:bg-amber-50 border-0", border: "border-amber-500/20", bg: "hover:bg-slate-50/50" },
    }
    const colors = personaColors[resolvedParams.persona] || personaColors.nri

    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in duration-500 pt-4 pb-8">
            <div className="flex flex-col mb-4 gap-1">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Transaction History</h1>
                <p className="text-slate-500 text-sm">View your past subscriptions and redemptions.</p>
            </div>

            <Navigation />

            <Card className="bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden mb-8">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader className="bg-slate-50/50 border-b border-slate-100/60">
                            <TableRow className="hover:bg-transparent">
                                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-4">Date</TableHead>
                                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-4">Type</TableHead>
                                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-4">Fund</TableHead>
                                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-4">Units</TableHead>
                                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-4 text-right">Amount (USD)</TableHead>
                                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-4 text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {transactions.map((txn: any) => {
                                const fund = db.funds.find((f: any) => f.id === txn.fundId)
                                return (
                                    <TableRow key={txn.id} className={`border-b border-slate-100/60 transition-colors ${colors.bg}`}>
                                        <TableCell className="text-sm text-slate-600 py-4">
                                            {new Date(txn.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                        </TableCell>
                                        <TableCell className="py-4">
                                            <Badge variant={txn.type === 'SUBSCRIPTION' ? 'secondary' : 'outline'} className={txn.type === 'SUBSCRIPTION' ? `rounded-md px-2 py-0.5 font-medium text-[11px] uppercase tracking-wider ${colors.badge}` : "bg-slate-50 text-slate-500 border-0 rounded-md px-2 py-0.5 font-medium text-[11px] uppercase tracking-wider"}>
                                                {txn.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-slate-600 font-medium py-4">{fund?.name || txn.fundId}</TableCell>
                                        <TableCell className="text-sm text-slate-500 py-4">{txn.units.toFixed(4)}</TableCell>
                                        <TableCell className="text-sm font-semibold text-slate-900 text-right py-4 tracking-tight">${txn.amountUSD.toLocaleString(undefined, { minimumFractionDigits: 2 })}</TableCell>
                                        <TableCell className="text-right py-4">
                                            <Badge variant="secondary" className={`border-0 rounded-md px-2 py-0.5 font-medium text-[11px] uppercase tracking-wider
                          ${txn.status === 'COMPLETED' ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-50' : ''}
                          ${txn.status === 'PENDING' ? 'text-amber-700 bg-amber-50 hover:bg-amber-50' : ''}
                        `}>
                                                {txn.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </div>
            </Card>
        </div>
    )
}
