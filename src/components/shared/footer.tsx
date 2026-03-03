import Link from "next/link"
import { Building2 } from "lucide-react"

export function Footer() {
    return (
        <footer className="w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto max-w-7xl px-4 md:px-6 py-8 md:py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="col-span-2 space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <Building2 className="h-6 w-6 text-primary" />
                            <span className="font-bold inline-block">GIFT City Mutual Funds</span>
                        </Link>
                        <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                            The definitive gateway for global investors accessing India's premier International Financial Services Centre.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm">Legal & Compliance</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Regulatory Disclosures</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm">Support</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Developer API</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} GIFT City Mutual Funds Platform. All rights reserved.</p>
                    <p>Regulated by IFSCA.</p>
                </div>
            </div>
        </footer>
    )
}
