import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',
        setupFiles: ['./vitest.setup.ts'],
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
        coverage: {
            provider: 'v8',
            reporter: ['text', 'json', 'html'],
            exclude: ['src/components/ui/**', 'src/lib/utils.ts', '.next/**', '*.config.*'],
            thresholds: {
                statements: 95,
                branches: 95,
                functions: 95,
                lines: 95,
            }
        },
    },
})
