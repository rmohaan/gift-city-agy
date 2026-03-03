import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GIFT City Mutual Funds",
  description: "Enterprise portal for foreign investment into Indian markets.",
};

import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { AuthProvider } from "@/contexts/auth-context";
import { LoaderProvider } from "@/contexts/loader-context";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#f6f9fc] text-slate-900 flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AuthProvider>
            <LoaderProvider>
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </LoaderProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
