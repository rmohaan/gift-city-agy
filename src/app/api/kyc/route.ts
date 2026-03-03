import { NextRequest, NextResponse } from 'next/server'
import { getDb, saveDb } from '@/lib/db'

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { name, country, investorType, passportNumber } = body

        if (!name || !country || !investorType || !passportNumber) {
            return NextResponse.json({ success: false, error: 'Missing required attributes' }, { status: 400 })
        }

        const db = await getDb()

        db.users['usr_123'] = {
            kycStatus: "APPROVED",
            name,
            country,
            investorType,
            passportNumber
        }

        await saveDb(db)

        return NextResponse.json({ success: true, data: db.users['usr_123'] })
    } catch (error) {
        return NextResponse.json({ success: false, error: 'KYC submission failed' }, { status: 500 })
    }
}
