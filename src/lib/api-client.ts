import { useLoader } from "@/contexts/loader-context"

/**
 * Fetch wrapper that adds:
 * 1. Global loader integration
 * 2. Exponential backoff with jitter for retries
 */
export async function fetchWithRetry(
    url: string,
    options: RequestInit = {},
    retries = 3,
    baseDelayMs = 500,
    onStart?: () => void,
    onStop?: () => void
): Promise<Response> {
    onStart?.()
    let attempt = 0

    while (attempt < retries) {
        try {
            const response = await fetch(url, options)

            // Only retry on 5xx server errors or 429 rate limits
            if (response.ok || (response.status !== 429 && response.status < 500)) {
                onStop?.()
                return response
            }

            throw new Error(`HTTP error! status: ${response.status}`)
        } catch (error) {
            attempt++
            if (attempt >= retries) {
                onStop?.()
                throw error
            }

            // Exponential backoff with jitter
            // Delay = baseDelayMs * 2^(attempt-1) + random(0, 100)
            const delay = (baseDelayMs * Math.pow(2, attempt - 1)) + Math.random() * 100
            await new Promise((resolve) => setTimeout(resolve, delay))
        }
    }

    onStop?.()
    throw new Error("Max retries reached")
}

// React Hook wrapper to automatically inject the loader context
export function useApiClient() {
    const { startLoading, stopLoading } = useLoader()

    const apiFetch = async (url: string, options: RequestInit = {}) => {
        return fetchWithRetry(url, options, 3, 500, startLoading, stopLoading)
    }

    return { apiFetch }
}
