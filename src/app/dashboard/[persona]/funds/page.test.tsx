import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import FundsPage from './page'

vi.mock('@/lib/db', () => ({
    getDb: vi.fn().mockResolvedValue({
        funds: [{
            id: 'fnd_1',
            name: 'Mock Fund',
            type: 'Equity',
            risk: 'High',
            nav: 100,
            currency: 'USD',
            minimumInvestment: 500,
            description: 'Test desc'
        }]
    })
}))

vi.mock('@/components/shared/navigation', () => ({
    Navigation: () => <nav>Navigation</nav>
}))

describe('Funds Page', () => {
    it('renders fund list', async () => {
        const Component = await FundsPage({ params: Promise.resolve({ persona: 'nri' }) })
        render(Component)
        expect(screen.getByText('Fund Discovery')).toBeInTheDocument()
        expect(screen.getByText('Mock Fund')).toBeInTheDocument()
        expect(screen.getByText('$500')).toBeInTheDocument()
    })
})
