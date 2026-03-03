import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import TransactionsPage from '@/app/dashboard/[persona]/transactions/page'
import OnboardingPage from '@/app/dashboard/[persona]/onboarding/page'

vi.mock('@/lib/db', () => ({
    getDb: vi.fn().mockResolvedValue({
        funds: [{ id: 'fnd_1', name: 'Mock Fund' }],
        transactions: [
            { id: 'txn_1', userId: 'nri_1', date: '2026-02-26T10:00:00Z', fundId: 'fnd_1', type: 'SUBSCRIPTION', units: 10, amountUSD: 5000, status: 'COMPLETED' },
            { id: 'txn_2', userId: 'nri_1', date: '2026-02-26T12:00:00Z', fundId: 'fnd_2', type: 'REDEMPTION', units: 5, amountUSD: 2500, status: 'PENDING' }
        ]
    })
}))

vi.mock('@/components/shared/navigation', () => ({
    Navigation: () => <nav>Navigation</nav>
}))

describe('Onboarding Page', () => {
    it('renders onboarding form', async () => {
        const Component = await OnboardingPage({ params: Promise.resolve({ persona: 'nri' }) })
        render(Component)
        expect(screen.getByText('Investor Onboarding')).toBeInTheDocument()
        expect(screen.getByLabelText('Full Legal Name')).toBeInTheDocument()
        expect(screen.getByText('Submit KYC Application')).toBeInTheDocument()
    })
})

describe('Transactions Page', () => {
    it('renders transactions list', async () => {
        const Component = await TransactionsPage({ params: Promise.resolve({ persona: 'nri' }) })
        render(Component)
        expect(screen.getByText('Transaction History')).toBeInTheDocument()
        expect(screen.getByText('Mock Fund')).toBeInTheDocument()
        expect(screen.getByText('SUBSCRIPTION')).toBeInTheDocument()
        expect(screen.getByText('$5,000.00')).toBeInTheDocument()
    })
})
