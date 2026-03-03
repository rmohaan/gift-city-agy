import { NextResponse } from 'next/server'
import { getDb } from '@/lib/db'

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const userId = searchParams.get('userId')

        const db = await getDb()

        if (userId && db.portfolio[userId]) {
            return NextResponse.json({ success: true, data: db.portfolio[userId] })
        }

        return NextResponse.json({ success: true, data: db.portfolio })
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch portfolio' }, { status: 500 })
    }
}
