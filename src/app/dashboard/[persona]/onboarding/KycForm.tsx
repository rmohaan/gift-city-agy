"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FileCheck, CheckCircle2, Loader2 } from "lucide-react";

interface KycFormProps {
    isInstitutional: boolean;
    btnColorClass: string;
    persona: "nri" | "fii" | "lrs" | "fif";
}

export function KycForm({ isInstitutional, btnColorClass, persona }: KycFormProps) {
    const [formData, setFormData] = useState({
        fullName: "",
        investorType: isInstitutional ? "institution" : "nri",
        country: "us",
        passport: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSelectChange = (id: string, value: string) => {
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Mock a submission delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Submitted KYC Data:", formData);
        setIsSubmitting(false);
        setIsSuccess(true);

        // Reset success state after a few seconds
        setTimeout(() => setIsSuccess(false), 5000);
    };

    return (
        <form className="flex flex-col h-full" onSubmit={handleSubmit}>
            <div className="space-y-6 flex-grow mb-6">
                <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-slate-700 font-medium text-sm">Full Legal Name</Label>
                    <Input
                        id="fullName"
                        persona={persona}
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="investorType" className="text-slate-700 font-medium text-sm">Investor Category</Label>
                        <Select
                            value={formData.investorType}
                            onValueChange={(val) => handleSelectChange("investorType", val)}
                        >
                            <SelectTrigger id="investorType" className="rounded-lg border-slate-200">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="nri">Non-Resident Indian (NRI)</SelectItem>
                                <SelectItem value="oci">Overseas Citizen of India (OCI)</SelectItem>
                                <SelectItem value="foreign">Foreign National</SelectItem>
                                <SelectItem value="institution">Foreign Institution / Family Office</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="country" className="text-slate-700 font-medium text-sm">Country of Residence</Label>
                        <Select
                            value={formData.country}
                            onValueChange={(val) => handleSelectChange("country", val)}
                        >
                            <SelectTrigger id="country" className="rounded-lg border-slate-200">
                                <SelectValue placeholder="Select country" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="us">United States</SelectItem>
                                <SelectItem value="uk">United Kingdom</SelectItem>
                                <SelectItem value="sg">Singapore</SelectItem>
                                <SelectItem value="ae">United Arab Emirates</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="passport" className="text-slate-700 font-medium text-sm">
                        {isInstitutional ? "Corporate ID / LEI" : "Passport Number"}
                    </Label>
                    <Input
                        id="passport"
                        persona={persona}
                        placeholder={isInstitutional ? "5493006MHB84DD0ZKW18" : "A12345678"}
                        className="rounded-lg border-slate-200"
                        value={formData.passport}
                        onChange={handleInputChange}
                        required
                    />
                </div>
            </div>

            <div className="bg-slate-50/50 border-t border-slate-100 p-5 mt-auto flex justify-end -mx-6 -mb-6">
                <Button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className={`font-medium rounded-lg px-6 shadow-sm text-white transition-all ${isSuccess ? "bg-emerald-600 hover:bg-emerald-700" : btnColorClass}`}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Processing...
                        </>
                    ) : isSuccess ? (
                        <>
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Submitted Successfully
                        </>
                    ) : (
                        <>
                            <FileCheck className="w-4 h-4 mr-2" />
                            {isInstitutional ? "Submit Corporate Documents" : "Submit KYC Application"}
                        </>
                    )}
                </Button>
            </div>
        </form>
    );
}
