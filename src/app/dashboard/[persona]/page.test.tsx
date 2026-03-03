import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Dashboard from './page'

vi.mock('@/lib/db', () => ({
    getDb: vi.fn().mockResolvedValue({
        portfolio: {
            nri_1: {
                totalValueUSD: 12500.50,
                holdings: [{ fundId: 'fnd_1', units: 10, currentValueUSD: 6250.25 }]
            }
        },
        transactions: [
            { id: 'txn_1', userId: 'nri_1', date: '2026-02-26T10:00:00Z', fundId: 'fnd_1', type: 'SUBSCRIPTION', amountUSD: 5000, status: 'COMPLETED' },
            { id: 'txn_2', userId: 'nri_1', date: '2026-02-26T12:00:00Z', fundId: 'fnd_1', type: 'REDEMPTION', amountUSD: 2000, status: 'PENDING' },
            { id: 'txn_3', userId: 'nri_1', date: '2026-02-26T14:00:00Z', fundId: 'fnd_unknown', type: 'SUBSCRIPTION', amountUSD: 1000, status: 'COMPLETED' }
        ],
        funds: [{ id: 'fnd_1', name: 'India Growth Inbound Equity' }]
    })
}))

// Mock Navigation component since it uses next/navigation hooks
vi.mock('@/components/shared/navigation', () => ({
    Navigation: () => <nav data-testid="mock-nav">Navigation</nav>
}))

describe('Dashboard Component', () => {
    it('renders portfolio value and active funds', async () => {
        const Component = await Dashboard({ params: Promise.resolve({ persona: 'nri' }) })
        render(Component)
        expect(screen.getByText('Dashboard')).toBeInTheDocument()
        expect(screen.getByTestId('portfolio-value')).toHaveTextContent('$12,500.50')
        expect(screen.getAllByText('India Growth Inbound Equity')[0]).toBeInTheDocument()
        expect(screen.getAllByText('subscription')[0]).toBeInTheDocument()
        expect(screen.getByText('$5,000.00')).toBeInTheDocument()
    })
})
