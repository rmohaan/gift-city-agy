import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChevronRight, Globe, TrendingUp, ShieldCheck, Building2, ExternalLink } from "lucide-react"

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-1 bg-[#f6f9fc]">
                {/* Hero Section */}
                <section className="w-full pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden relative border-b border-slate-200/60 bg-white">
                    <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
                        <div className="max-w-[800px] mb-8">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1]">
                                Global Investing through <br />
                                <span className="text-blue-600">GIFT City.</span>
                            </h1>
                            <p className="mt-6 text-lg md:text-xl text-slate-500 max-w-[600px] leading-relaxed">
                                The definitive platform for NRIs, Foreign Nationals, and Institutions to access premium mutual funds in India's premier international financial center.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 mt-10">
                                <Button asChild size="lg" className="h-12 px-8 rounded-full text-base font-medium shadow-[0_2px_10px_rgba(37,99,235,0.2)] hover:shadow-[0_4px_20px_rgba(37,99,235,0.3)] bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5 transition-all">
                                    <Link href="/login">
                                        Open Account
                                        <ChevronRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button variant="outline" size="lg" className="h-12 px-8 rounded-full text-base font-medium border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900" asChild>
                                    <Link href="/dashboard/nri/funds">Explore Funds</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* What it does & How to onboard */}
                <section className="w-full py-20 px-4 md:px-6">
                    <div className="container mx-auto max-w-6xl">
                        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-start">
                            <div className="space-y-8">
                                <div>
                                    <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 mb-6">
                                        The Initiative
                                    </div>
                                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">What is GIFT City?</h2>
                                    <p className="text-slate-500 mt-4 text-lg leading-relaxed">
                                        Gujarat International Finance Tec-City (GIFT City) is India's first operational smart city and International Financial Services Centre (IFSC). It offers a world-class regulatory environment designed specifically for global investors seeking exposure to Indian and international markets.
                                    </p>
                                </div>
                                <ul className="space-y-6">
                                    <li className="flex items-start gap-4">
                                        <div className="rounded-lg bg-emerald-50 p-2.5 mt-1">
                                            <Globe className="h-5 w-5 text-emerald-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-900 text-lg">100% Tax Exemption</h4>
                                            <p className="text-slate-500 mt-1">For 10 consecutive years out of 15 years.</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="rounded-lg bg-blue-50 p-2.5 mt-1">
                                            <ShieldCheck className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-900 text-lg">Unified Regulator</h4>
                                            <p className="text-slate-500 mt-1">IFSCA ensures global standards of compliance.</p>
                                        </div>
                                    </li>
                                    <li className="flex items-start gap-4">
                                        <div className="rounded-lg bg-purple-50 p-2.5 mt-1">
                                            <TrendingUp className="h-5 w-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-slate-900 text-lg">Dollar Settlements</h4>
                                            <p className="text-slate-500 mt-1">Seamless USD denominated trades and settlements.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            <Card className="bg-white border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04),0_2px_4px_rgb(0,0,0,0.02)] rounded-3xl p-8 lg:p-10 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <Building2 className="w-48 h-48" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-8 relative z-10">How to Onboard</h3>
                                <div className="space-y-8 relative z-10">
                                    <div className="flex gap-5">
                                        <div className="flex flex-col items-center">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-semibold text-sm border border-slate-200">1</div>
                                            <div className="h-full w-px bg-slate-200 my-2"></div>
                                        </div>
                                        <div className="pb-4">
                                            <h4 className="font-bold text-slate-900 text-lg">Select Profile</h4>
                                            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">Choose between NRI, Foreign Investor, or LRS profiles to tailor your regulatory journey.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-5">
                                        <div className="flex flex-col items-center">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 font-semibold text-sm border border-slate-200">2</div>
                                            <div className="h-full w-px bg-slate-200 my-2"></div>
                                        </div>
                                        <div className="pb-4">
                                            <h4 className="font-bold text-slate-900 text-lg">Paperless KYC</h4>
                                            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">Submit your passport and foreign address proof. No Indian PAN card required for non-residents.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-5">
                                        <div className="flex flex-col items-center">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold text-sm shadow-md shadow-blue-500/20">3</div>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-900 text-lg">Fund & Invest</h4>
                                            <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">Transfer funds in USD and instantly allocate to high-yield Indian and global asset classes.</p>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Who can benefit */}
                <section className="w-full py-20 bg-white border-y border-slate-200/60">
                    <div className="container px-4 md:px-6 mx-auto max-w-6xl">
                        <div className="mb-12 max-w-2xl">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl mb-4">Who Can Benefit?</h2>
                            <p className="text-slate-500 text-lg">Tailored investment vehicles for various categories of sophisticated investors globally.</p>
                        </div>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            <Card className="bg-white border border-slate-200 shadow-[0_2px_8px_rgb(0,0,0,0.04),0_1px_2px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgb(0,0,0,0.06),0_2px_6px_rgb(0,0,0,0.03)] hover:-translate-y-1 transition-all duration-300 rounded-2xl">
                                <CardHeader className="pb-4">
                                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                                        <Building2 className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-slate-900">Non-Resident Indians</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-500 leading-relaxed">Access Indian markets without bringing capital onshore. Enjoy simplified KYC without requiring a PAN card.</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-white border border-slate-200 shadow-[0_2px_8px_rgb(0,0,0,0.04),0_1px_2px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgb(0,0,0,0.06),0_2px_6px_rgb(0,0,0,0.03)] hover:-translate-y-1 transition-all duration-300 rounded-2xl">
                                <CardHeader className="pb-4">
                                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                                        <Globe className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-slate-900">Foreign Institutions</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-500 leading-relaxed">Institutional grade setup with zero capital gains tax and unified regulatory approvals via IFSCA.</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-white border border-slate-200 shadow-[0_2px_8px_rgb(0,0,0,0.04),0_1px_2px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgb(0,0,0,0.06),0_2px_6px_rgb(0,0,0,0.03)] hover:-translate-y-1 transition-all duration-300 rounded-2xl">
                                <CardHeader className="pb-4">
                                    <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                                        <TrendingUp className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-slate-900">Resident Indians (LRS)</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-500 leading-relaxed">Invest in global outbound funds compliantly using the RBI's Liberalised Remittance Scheme.</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-white border border-slate-200 shadow-[0_2px_8px_rgb(0,0,0,0.04),0_1px_2px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_24px_rgb(0,0,0,0.06),0_2px_6px_rgb(0,0,0,0.03)] hover:-translate-y-1 transition-all duration-300 rounded-2xl">
                                <CardHeader className="pb-4">
                                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mb-4">
                                        <ShieldCheck className="w-6 h-6" />
                                    </div>
                                    <CardTitle className="text-lg font-bold text-slate-900">Family Offices (FIF)</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-slate-500 leading-relaxed">Set up structures in a premium jurisdiction to manage multi-asset global and domestic wealth.</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* SEBI Circular Summary */}
                <section className="w-full py-20">
                    <div className="container px-4 md:px-6 mx-auto max-w-4xl">
                        <Card className="bg-white border-0 shadow-[0_2px_10px_rgb(0,0,0,0.04),0_1px_3px_rgb(0,0,0,0.02)] rounded-3xl overflow-hidden relative group">
                            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
                            <CardHeader className="px-8 pt-8 pb-4">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-2">
                                        <div className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-blue-600 mb-2">
                                            Regulatory Update
                                        </div>
                                        <CardTitle className="text-2xl font-bold text-slate-900">RBI & SEBI Guidelines</CardTitle>
                                        <CardDescription className="text-slate-500 text-base">Recent circular on Portfolio Management in IFSC</CardDescription>
                                    </div>
                                    <Button variant="ghost" size="icon" className="hidden sm:flex text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full">
                                        <ExternalLink className="w-5 h-5" />
                                    </Button>
                                </div>
                            </CardHeader>
                            <CardContent className="px-8 pb-8">
                                <div className="space-y-4 text-slate-600 leading-relaxed">
                                    <p>
                                        Under the recent circular issued jointly, resident Indians are now explicitly permitted to open Foreign Currency Accounts (FCA) in GIFT IFSC specifically for making investments under LRS, streamlining the previously complex remittance processes.
                                    </p>
                                    <p>
                                        Furthermore, the circular clarifies that 100% of the corpus of a scheme in an IFSC Alternative Investment Fund (AIF) can now be invested in securities listed in India alongside foreign securities, offering unprecedented flexibility for fund managers and investors looking for diversified portfolios acting as a single gateway.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>
            </main>
        </div>
    )
}
