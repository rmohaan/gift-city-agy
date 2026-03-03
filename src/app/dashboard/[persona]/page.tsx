import { Navigation } from "@/components/shared/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, PiggyBank, BriefcaseBusiness } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export const dynamic = 'force-dynamic'

export default async function Dashboard({ params }: { params: Promise<{ persona: string }> }) {
  const resolvedParams = await params;
  const { getDb } = await import('@/lib/db')
  const db = await getDb()
  const personaId = `${resolvedParams.persona}_1` // e.g., 'nri' -> 'nri_1'
  const portfolio = db.portfolio[personaId] || { totalValueUSD: 0, holdings: [] }
  const allTransactions = db.transactions || []
  const transactions = allTransactions.filter((t: any) => t.userId === personaId)

  const personaColors: Record<string, { text: string, bg: string, border: string }> = {
    nri: { text: "text-blue-600 dark:text-blue-400", bg: "bg-blue-600/5", border: "border-blue-500/20 hover:border-blue-500/50" },
    fii: { text: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-600/5", border: "border-emerald-500/20 hover:border-emerald-500/50" },
    lrs: { text: "text-purple-600 dark:text-purple-400", bg: "bg-purple-600/5", border: "border-purple-500/20 hover:border-purple-500/50" },
    fif: { text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-600/5", border: "border-amber-500/20 hover:border-amber-500/50" },
  }
  const activeColors = personaColors[resolvedParams.persona] || personaColors.nri

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in duration-500 pt-4 pb-8">
      <div className="flex flex-col mb-4 gap-1">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm">Overview of your GIFT City investments.</p>
      </div>

      <Navigation />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card className="bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden relative group">
          <div className={`absolute top-0 left-0 w-full h-1 ${activeColors.bg.replace('/5', '')} opacity-40`} />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-5">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Balance</CardTitle>
            <DollarSign className={`h-4 w-4 ${activeColors.text}`} />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 tracking-tight" data-testid="portfolio-value">
              ${portfolio.totalValueUSD.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <p className="text-sm text-emerald-600 font-medium mt-1 inline-flex items-center gap-1">
              +2.4% <span className="text-slate-400 font-normal">from last month</span>
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-5">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active Funds</CardTitle>
            <BriefcaseBusiness className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900 tracking-tight">{portfolio.holdings.length}</div>
            <p className="text-sm text-slate-500 mt-1">Across 2 asset classes</p>
          </CardContent>
        </Card>

        {portfolio.holdings.map((h: any) => {
          const fund = db.funds.find((f: any) => f.id === h.fundId)
          return (
            <Card key={h.fundId} className="bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden group hover:shadow-[0_4px_12px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.02)] hover:-translate-y-0.5 transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-5">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate pr-2 group-hover:text-slate-700 transition-colors" title={fund?.name}>{fund?.name}</CardTitle>
                <PiggyBank className="h-4 w-4 text-slate-300 group-hover:text-slate-400 transition-colors shrink-0" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-800 tracking-tight">${h.currentValueUSD.toLocaleString()}</div>
                <p className="text-sm text-slate-500 mt-1">{h.units.toFixed(2)} units</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900 tracking-tight">Recent Activity</h2>
      </div>
      <Card className="bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-slate-50/50 border-b border-slate-100/60">
              <TableRow className="hover:bg-transparent">
                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-3">Date</TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-3">Type</TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-3">Description</TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-3 text-right">Amount</TableHead>
                <TableHead className="text-xs font-medium uppercase tracking-wider text-slate-500 py-3 text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.slice(0, 5).map((txn: any) => {
                const fund = db.funds.find((f: any) => f.id === txn.fundId)
                return (
                  <TableRow key={txn.id} className="border-b border-slate-100/60 hover:bg-slate-50/50 transition-colors">
                    <TableCell className="text-sm text-slate-600 py-4">{new Date(txn.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</TableCell>
                    <TableCell className="py-4">
                      <span className="text-sm font-medium text-slate-700 capitalize">
                        {txn.type.toLowerCase()}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600 font-medium py-4">{fund?.name || txn.fundId}</TableCell>
                    <TableCell className="text-sm font-semibold text-slate-900 text-right py-4 tracking-tight">
                      ${txn.amountUSD.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-right py-4">
                      <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-0 rounded-md px-2 py-0.5 font-medium text-[11px] uppercase tracking-wider">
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
