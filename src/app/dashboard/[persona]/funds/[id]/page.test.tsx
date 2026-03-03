import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import FundDetailsPage from './page'

vi.mock('@/lib/db', () => ({
    getDb: vi.fn().mockResolvedValue({
        funds: [{
            id: 'fnd_1',
            name: 'Mock Details Fund',
            type: 'Equity',
            risk: 'High',
            nav: 125.50,
            currency: 'USD',
            minimumInvestment: 1000,
            description: 'Detail view test description'
        }]
    })
}))

describe('Fund Details Page', () => {
    it('renders fund information', async () => {
        // Await params promise as required in Next 15 Dynamic Route Params
        const params = Promise.resolve({ id: 'fnd_1' })
        const Component = await FundDetailsPage({ params })
        render(Component)

        expect(screen.getByText('Mock Details Fund')).toBeInTheDocument()
        expect(screen.getByText('Detail view test description')).toBeInTheDocument()
        expect(screen.getByText('$125.50')).toBeInTheDocument()
        expect(screen.getByText('Subscribe via Wire Transfer')).toBeInTheDocument()
    })

    it('shows not found when fund does not exist', async () => {
        const params = Promise.resolve({ id: 'invalid_id' })
        const Component = await FundDetailsPage({ params })
        render(Component)
        expect(screen.getByText('Fund not found')).toBeInTheDocument()
    })
})
