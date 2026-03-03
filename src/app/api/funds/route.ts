import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function GET() {
    try {
        const db = await getDb()
        return NextResponse.json({ success: true, data: db.funds })
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch funds' }, { status: 500 })
    }
}
