"use client"

import React, { createContext, useContext, useState, ReactNode } from "react"
import { Loader2 } from "lucide-react"

interface LoaderContextType {
    isLoading: boolean
    startLoading: () => void
    stopLoading: () => void
}

const LoaderContext = createContext<LoaderContextType | undefined>(undefined)

export function LoaderProvider({ children }: { children: ReactNode }) {
    const [isLoading, setIsLoading] = useState(false)

    const startLoading = () => setIsLoading(true)
    const stopLoading = () => setIsLoading(false)

    return (
        <LoaderContext.Provider value={{ isLoading, startLoading, stopLoading }}>
            {children}
            {isLoading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
                    <div className="flex flex-col items-center space-y-4">
                        <Loader2 className="h-10 w-10 animate-spin text-primary" />
                        <p className="text-lg font-medium text-primary">Processing...</p>
                    </div>
                </div>
            )}
        </LoaderContext.Provider>
    )
}

export function useLoader() {
    const context = useContext(LoaderContext)
    if (context === undefined) {
        throw new Error("useLoader must be used within a LoaderProvider")
    }
    return context
}
