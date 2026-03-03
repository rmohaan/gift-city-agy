import { Navigation } from "@/components/shared/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import { SecureDocumentUpload } from "@/components/shared/SecureDocumentUpload"
import { KycForm } from "./KycForm"

export default async function OnboardingPage({ params }: { params: Promise<{ persona: string }> }) {
    const resolvedParams = await params;
    const isInstitutional = resolvedParams.persona === 'fii' || resolvedParams.persona === 'fif'

    const personaColors: Record<string, { bg: string, text: string, border: string, btn: string }> = {
        nri: { bg: "bg-blue-50", text: "text-blue-600", border: "border-blue-100", btn: "bg-blue-600 hover:bg-blue-700" },
        fii: { bg: "bg-emerald-50", text: "text-emerald-600", border: "border-emerald-100", btn: "bg-emerald-600 hover:bg-emerald-700" },
        lrs: { bg: "bg-purple-50", text: "text-purple-600", border: "border-purple-100", btn: "bg-purple-600 hover:bg-purple-700" },
        fif: { bg: "bg-amber-50", text: "text-amber-600", border: "border-amber-100", btn: "bg-amber-600 hover:bg-amber-700" },
    }
    const colors = personaColors[resolvedParams.persona] || personaColors.nri

    return (
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 animate-in fade-in duration-500 pt-4 pb-8">
            <div className="flex flex-col mb-4 gap-1">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                    {isInstitutional ? "Institutional Compliance" : "Investor Onboarding"}
                </h1>
                <p className="text-slate-500 text-sm">
                    {isInstitutional ? "Simplified LEI and corporate document submission for global entities." : "Fast-track paperless KYC for global non-resident investors."}
                </p>
            </div>

            <Navigation />

            <div className="grid lg:grid-cols-[2fr_1fr] gap-8 items-stretch">
                <div className="space-y-6 h-full">
                    <Card className="bg-white border-0 shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] rounded-xl overflow-hidden h-full flex flex-col">
                        <CardHeader className="border-b border-slate-100 pb-5 bg-slate-50/50">
                            <CardTitle className="text-xl font-bold text-slate-900 tracking-tight">{isInstitutional ? "Corporate KYC Application" : "KYC Application"}</CardTitle>
                            <CardDescription className="text-slate-500 mt-1">
                                {isInstitutional
                                    ? "Submit institutional details to activate your active FME/FPI GIFT City entity."
                                    : "Submit your details to activate your GIFT City investment account without requiring an Indian PAN card."}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 flex-grow flex flex-col">
                            <KycForm isInstitutional={isInstitutional} btnColorClass={colors.btn} persona={resolvedParams.persona as any} />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6 flex flex-col h-full">
                    <Card className={`border-0 rounded-xl overflow-hidden shadow-[0_2px_5px_rgba(0,0,0,0.04),0_1px_2px_rgba(0,0,0,0.02)] ${colors.bg}`}>
                        <CardContent className="pt-6">
                            <div className={`text-xs font-semibold uppercase tracking-wider mb-3 flex items-center ${colors.text}`}>
                                <CheckCircle className="w-3.5 h-3.5 mr-1" />
                                {isInstitutional ? "Institutional Requirements" : "Simplified Requirements"}
                            </div>
                            <ul className="space-y-4">
                                <li className="flex gap-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-white font-semibold text-xs shadow-sm ${colors.text}`}>1</div>
                                    <div>
                                        <strong className="text-sm text-slate-900 block mb-0.5">{isInstitutional ? "Entity Registration" : "Identity Proof"}</strong>
                                        <p className="text-slate-500 text-xs leading-relaxed">{isInstitutional ? "Certificate of Incorporation or equivalent." : "Valid foreign passport or OCI card."}</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-white font-semibold text-xs shadow-sm ${colors.text}`}>2</div>
                                    <div>
                                        <strong className="text-sm text-slate-900 block mb-0.5">{isInstitutional ? "Authorized Signatory" : "Address Proof"}</strong>
                                        <p className="text-slate-500 text-xs leading-relaxed">{isInstitutional ? "Board resolution and signatory list." : "Utility bill or bank statement from country of residence."}</p>
                                    </div>
                                </li>
                                <li className="flex gap-3">
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 bg-white font-semibold text-xs shadow-sm ${colors.text}`}>3</div>
                                    <div>
                                        <strong className="text-sm text-slate-900 block mb-0.5">{isInstitutional ? "Global Identifier" : "Tax Identifier"}</strong>
                                        <p className="text-slate-500 text-xs leading-relaxed">{isInstitutional ? "Legal Entity Identifier (LEI) or GIIN." : "SSN, TIN or local tax ID (PAN NOT needed)."}</p>
                                    </div>
                                </li>
                            </ul>
                        </CardContent>
                    </Card>

                    <SecureDocumentUpload />
                </div>
            </div>
        </div>
    )
}
