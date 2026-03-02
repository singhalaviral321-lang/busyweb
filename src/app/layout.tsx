import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Busyweb - Zero-Friction Website Generator",
    description: "Create professional websites for your business in seconds.",
    manifest: "/manifest.json",
    appleWebApp: {
        capable: true,
        statusBarStyle: "default",
        title: "Busyweb",
    },
};

export const viewport: Viewport = {
    themeColor: "#3c66f2",
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="mobile-viewport bg-slate-50 relative">
                    {children}
                </div>
            </body>
        </html>
    );
}
