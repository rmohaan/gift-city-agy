import { NextRequest, NextResponse } from 'next/server'
import { getDb, saveDb } from '@/lib/db'

export async function GET() {
    try {
        const db = await getDb()
        return NextResponse.json({ success: true, data: db.transactions || [] })
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch transactions' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { fundId, amountUSD, type } = body

        if (!fundId || !amountUSD || !type) {
            return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 })
        }

        const db = await getDb()
        const fund = db.funds.find((f: any) => f.id === fundId)

        if (!fund) {
            return NextResponse.json({ success: false, error: 'Fund not found' }, { status: 404 })
        }

        if (amountUSD < fund.minimumInvestment) {
            return NextResponse.json({ success: false, error: `Minimum investment is $${fund.minimumInvestment}` }, { status: 400 })
        }

        const units = amountUSD / fund.nav
        const newTxn = {
            id: `txn_${Date.now()}`,
            date: new Date().toISOString(),
            fundId,
            type,
            amountUSD,
            units,
            status: 'COMPLETED'
        }

        if (!db.transactions) {
            db.transactions = []
        }
        db.transactions.push(newTxn)

        // Update portfolio (Simplified mock)
        const userPortfolio = db.portfolio['nri_1']
        if (userPortfolio) {
            userPortfolio.totalValueUSD += amountUSD

            const holdingIndex = userPortfolio.holdings.findIndex((h: any) => h.fundId === fundId)
            if (holdingIndex >= 0) {
                userPortfolio.holdings[holdingIndex].units += units
                userPortfolio.holdings[holdingIndex].currentValueUSD += amountUSD
            } else {
                userPortfolio.holdings.push({
                    fundId,
                    units,
                    currentValueUSD: amountUSD
                })
            }
        }

        await saveDb(db)

        return NextResponse.json({ success: true, data: newTxn })
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Transaction failed' }, { status: 500 })
    }
}
