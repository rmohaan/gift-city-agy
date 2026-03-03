"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface InvestFormProps {
    fundCurrency: string;
    minimumInvestment: number;
    currentNav: number;
    btnColorClass: string;
    persona?: "nri" | "fii" | "lrs" | "fif";
}

export function InvestForm({ fundCurrency, minimumInvestment, currentNav, btnColorClass, persona }: InvestFormProps) {
    const [amount, setAmount] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const parsedAmount = parseFloat(amount);
    const isValidAmount = !isNaN(parsedAmount) && parsedAmount >= minimumInvestment;
    const estimatedUnits = !isNaN(parsedAmount) && parsedAmount > 0 ? (parsedAmount / currentNav).toFixed(4) : "--";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValidAmount) return;

        setIsSubmitting(true);
        // Mock a submission delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Subscribing to fund with amount:", amount);
        setIsSubmitting(false);
        // Additional completion logic could go here
    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
                <Label htmlFor="amount" className="text-slate-900 font-bold text-[10px] uppercase tracking-widest">
                    Amount ({fundCurrency})
                </Label>
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-base pointer-events-none">$</div>
                    <Input
                        id="amount"
                        type="number"
                        persona={persona}
                        placeholder={minimumInvestment.toLocaleString()}
                        min={minimumInvestment}
                        step="0.01"
                        className="pl-8 h-12 text-sm font-semibold border-slate-200 rounded-sm shadow-none bg-white"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        required
                        aria-invalid={Boolean(amount && !isValidAmount)}
                    />
                </div>
                <p className={`text-[11px] font-medium pt-1 ${amount && !isValidAmount ? "text-red-500" : "text-slate-500"}`}>
                    Min. ${minimumInvestment.toLocaleString()} required
                </p>
            </div>

            <div className="rounded-sm bg-slate-50/80 p-4 text-xs space-y-3">
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium tracking-wide">Estimated Units</span>
                    <span className="font-bold text-slate-900">{estimatedUnits}</span>
                </div>
                <div className="h-px w-full bg-slate-200/50" />
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium tracking-wide">Transaction Fee</span>
                    <span className="font-bold text-emerald-600">$0.00</span>
                </div>
            </div>

            <div className="flex flex-col gap-4 mt-8">
                <Button
                    type="submit"
                    disabled={!isValidAmount || isSubmitting}
                    className={`w-full font-bold rounded-sm text-white h-12 text-sm shadow-none transition-colors ${!isValidAmount ? "opacity-50 cursor-not-allowed" : btnColorClass}`}
                    size="lg"
                >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Subscribe via Wire Transfer"}
                </Button>
            </div>
        </form>
    );
}
