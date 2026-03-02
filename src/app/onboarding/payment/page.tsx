"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ShieldCheck, Zap, Globe, Smartphone, CheckCircle2, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PaymentWall() {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handlePayment = async (method: string) => {
        setIsLoading(true);
        // Mock payment simulation
        setTimeout(() => {
            router.push("/dashboard");
        }, 2000);
    };

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            <div className="space-y-4 text-center py-6">
                <div className="w-20 h-20 bg-primary-600 rounded-[2rem] mx-auto flex items-center justify-center shadow-2xl shadow-primary-200">
                    <Zap className="w-10 h-10 text-white fill-white" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Unlock Your Website</h1>
                    <p className="text-slate-500 font-medium">Your site is ready to go live. Just one step away from reaching customers.</p>
                </div>
            </div>

            {/* Pricing Card */}
            <div className="p-8 rounded-[3rem] bg-slate-900 text-white shadow-2xl space-y-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl" />

                <div className="flex flex-col items-center gap-2 relative z-10">
                    <span className="px-4 py-1.5 rounded-full bg-primary-600 text-[10px] font-black uppercase tracking-widest shadow-lg">Annual Plan</span>
                    <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold">₹</span>
                        <span className="text-5xl font-black tracking-tight">499</span>
                        <span className="text-slate-400 font-bold uppercase tracking-widest text-xs">/ Year</span>
                    </div>
                </div>

                <div className="space-y-4 relative z-10">
                    {[
                        { icon: Globe, text: "Custom .busyweb.in domain" },
                        { icon: Smartphone, text: "Mobile-Optimized Layout" },
                        { icon: Zap, text: "AI Content Studio Access" },
                        { icon: ShieldCheck, text: "SSL Secure Hosting" },
                    ].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-4 text-slate-300">
                            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                                <feature.icon className="w-4 h-4 text-primary-400" />
                            </div>
                            <span className="font-bold text-sm">{feature.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Payment Options */}
            <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest text-center">Fast Checkout with UPI</h4>
                <div className="grid grid-cols-1 gap-3">
                    <Button
                        onClick={() => handlePayment("gpay")}
                        className="h-16 bg-white border-2 border-slate-100 text-slate-800 hover:border-primary-500 hover:bg-slate-50 shadow-sm flex items-center justify-center gap-3 active:scale-95"
                        isLoading={isLoading}
                    >
                        <div className="flex items-center gap-1 font-black italic">
                            <span className="text-blue-500">G</span>
                            <span className="text-red-500">o</span>
                            <span className="text-amber-500">o</span>
                            <span className="text-blue-500">g</span>
                            <span className="text-emerald-500">l</span>
                            <span className="text-red-500">e</span>
                            <span className="ml-1 not-italic">Pay</span>
                        </div>
                    </Button>

                    <Button
                        onClick={() => handlePayment("phonepe")}
                        className="h-16 bg-white border-2 border-slate-100 text-slate-800 hover:border-primary-500 hover:bg-slate-50 shadow-sm flex items-center justify-center gap-3 active:scale-95"
                        isLoading={isLoading}
                    >
                        <span className="font-black text-purple-600">PhonePe</span>
                    </Button>
                </div>
            </div>

            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest px-8 leading-relaxed">
                100% Secure Transaction. Tax included. No hidden fees.
            </p>
        </div>
    );
}
