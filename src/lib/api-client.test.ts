import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchWithRetry } from './api-client'

// Mock the global fetch
global.fetch = vi.fn()

describe('fetchWithRetry', () => {
    beforeEach(() => {
        vi.resetAllMocks()
    })

    it('should return on first successful request', async () => {
        const mockResponse = { ok: true, status: 200 } as Response
        vi.mocked(global.fetch).mockResolvedValueOnce(mockResponse)

        const onStart = vi.fn()
        const onStop = vi.fn()

        const res = await fetchWithRetry('https://api.example.com', {}, 3, 100, onStart, onStop)

        expect(res).toBe(mockResponse)
        expect(global.fetch).toHaveBeenCalledTimes(1)
        expect(onStart).toHaveBeenCalledTimes(1)
        expect(onStop).toHaveBeenCalledTimes(1)
    })

    it('should retry on 500 error and succeed on second attempt', async () => {
        const errorResponse = { ok: false, status: 500 } as Response
        const successResponse = { ok: true, status: 200 } as Response

        vi.mocked(global.fetch)
            .mockResolvedValueOnce(errorResponse)
            .mockResolvedValueOnce(successResponse)

        const onStart = vi.fn()
        const onStop = vi.fn()

        const res = await fetchWithRetry('https://api.example.com', {}, 3, 10, onStart, onStop)

        expect(res).toBe(successResponse)
        expect(global.fetch).toHaveBeenCalledTimes(2)
        expect(onStart).toHaveBeenCalledTimes(1)
        expect(onStop).toHaveBeenCalledTimes(1)
    })

    it('should NOT retry on 404 client error', async () => {
        const clientErrorResponse = { ok: false, status: 404 } as Response
        vi.mocked(global.fetch).mockResolvedValue(clientErrorResponse)

        const res = await fetchWithRetry('https://api.example.com', {}, 3, 10)

        expect(res).toBe(clientErrorResponse)
        expect(global.fetch).toHaveBeenCalledTimes(1)
    })

    it('should exhaust retries on continuous 500 errors', async () => {
        const errorResponse = { ok: false, status: 500 } as Response
        vi.mocked(global.fetch).mockResolvedValue(errorResponse)

        await expect(fetchWithRetry('https://api.example.com', {}, 3, 10)).rejects.toThrow('HTTP error! status: 500')
        expect(global.fetch).toHaveBeenCalledTimes(3)
    })
})
