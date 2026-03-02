import { Button } from "@/components/ui/Button";
import { ArrowRight, Zap, Palette, Layout, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <main className="flex flex-col min-h-screen px-6 py-8 animate-fade-in relative z-10">
            {/* Header */}
            <nav className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-200">
                        <Zap className="text-white w-6 h-6 fill-white" />
                    </div>
                    <span className="text-2xl font-black text-slate-800 tracking-tight">Busy<span className="text-primary-600">web</span></span>
                </div>
                <Link href="/login">
                    <Button variant="ghost" className="text-slate-600 font-medium tracking-tight">Login</Button>
                </Link>
            </nav>

            {/* Hero Section */}
            <div className="flex-1 flex flex-col justify-center gap-8 mb-16">
                <div className="space-y-4">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-600 text-sm font-bold tracking-wide uppercase border border-primary-100 shadow-sm">
                        Zero-Friction Website Builder
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                        Launch Your Online Store <span className="text-primary-600 underline underline-offset-4 decoration-4">in Seconds</span>
                    </h1>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                        AI-powered, mobile-first websites for Indian MSMEs. No coding. No hassle. Just growth.
                    </p>
                </div>

                {/* Feature Highlights */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-premium bg-white shadow-sm border border-slate-100">
                        <Layout className="w-6 h-6 text-primary-500 mb-2" />
                        <h3 className="font-bold text-slate-800">No Coding</h3>
                        <p className="text-xs text-slate-500">Edit easily on mobile</p>
                    </div>
                    <div className="p-4 rounded-premium bg-white shadow-sm border border-slate-100">
                        <Smartphone className="w-6 h-6 text-accent-500 mb-2" />
                        <h3 className="font-bold text-slate-800">Mobile First</h3>
                        <p className="text-xs text-slate-500">Optimized for phones</p>
                    </div>
                </div>

                <Link href="/onboarding" className="w-full">
                    <Button size="lg" className="w-full flex items-center gap-3">
                        Get Started Free <ArrowRight className="w-5 h-5" />
                    </Button>
                </Link>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 -z-10 w-64 h-64 bg-primary-100/50 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-accent-100/30 rounded-full blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2" />

            {/* Trust Badges */}
            <div className="text-center space-y-4 py-8 border-t border-slate-100">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Built for Pioneers</p>
                <div className="flex justify-center gap-8 saturate-0 opacity-40">
                    {/* Placeholders for partner logos */}
                    <div className="font-bold text-xl">UPI</div>
                    <div className="font-bold text-xl">MSME</div>
                    <div className="font-bold text-xl">DPIIT</div>
                </div>
            </div>
        </main>
    );
}
