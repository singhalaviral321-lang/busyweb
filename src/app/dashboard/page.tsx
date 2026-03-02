"use client";
import { useEffect, useState } from "react";
import { Zap, RefreshCw, Share2, Globe, Layout, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";
import { getUserDoc, UserDoc } from "@/lib/firestore";
import { onAuthStateChanged } from "firebase/auth";

export default function Dashboard() {
    const [businessName, setBusinessName] = useState("Ramesh Hardware");
    const [userData, setUserData] = useState<UserDoc | null>(null);

    useEffect(() => {
        // Check for cached name from onboarding
        const cachedName = localStorage.getItem("business_name");
        if (cachedName) setBusinessName(cachedName);

        // Fetch real Firestore data
        const unsub = onAuthStateChanged(auth, async (user) => {
            if (user) {
                const data = await getUserDoc(user.uid);
                if (data) {
                    setUserData(data);
                }
            }
        });

        return () => unsub();
    }, []);

    return (
        <div className="space-y-8 pb-10">
            {/* Header */}
            <header className="flex flex-col gap-1">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-none">Your Business Site</p>
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">{businessName}</h1>
                    <div className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black uppercase tracking-widest shadow-sm">
                        {userData?.lastSyncStatus === 'synced' ? 'Synced' : 'Active'}
                    </div>
                </div>
            </header>

            {/* Live Sync Status Banner */}
            <section className="p-6 rounded-[2rem] bg-slate-900 border border-slate-800 shadow-xl relative overflow-hidden group active:scale-95 transition-all cursor-pointer">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl" />
                <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                            <RefreshCw className="w-6 h-6 text-white animate-spin-slow" />
                        </div>
                        <div className="space-y-0.5 text-left">
                            <h3 className="font-black text-white text-lg tracking-tight">Live Sync Active</h3>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Next scan in 4 hours</p>
                        </div>
                    </div>
                    <Button size="icon" variant="ghost" className="w-10 h-10 bg-white/5 border border-white/10 text-white rounded-xl">
                        <Zap className="w-4 h-4 fill-primary-400 text-primary-400" />
                    </Button>
                </div>
            </section>

            {/* Website Management Panel */}
            <section className="space-y-4">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest px-2 text-center">Engine Control</h4>

                <div className="grid grid-cols-1 gap-4">
                    {/* Direct Preview Link */}
                    <div className="p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm flex items-center justify-between group active:bg-slate-50 transition-all cursor-pointer">
                        <div className="flex items-center gap-4 text-left">
                            <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center transition-transform group-hover:scale-110">
                                <Globe className="w-7 h-7 text-primary-600" />
                            </div>
                            <div className="space-y-0.5">
                                <h4 className="font-black text-slate-900 tracking-tight text-lg leading-tight">Live Preview</h4>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Check your online store</p>
                            </div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-primary-50 transition-colors">
                            →
                        </div>
                    </div>

                    {/* Quick Editor */}
                    <div className="p-6 rounded-[2.5rem] bg-white border border-slate-100 shadow-sm flex items-center justify-between group active:bg-slate-50 transition-all cursor-pointer">
                        <div className="flex items-center gap-4 text-left">
                            <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center transition-transform group-hover:scale-110">
                                <Layout className="w-7 h-7 text-amber-600" />
                            </div>
                            <div className="space-y-0.5">
                                <h4 className="font-black text-slate-900 tracking-tight text-lg leading-tight">Quick Edit</h4>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Tweak design & content</p>
                            </div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-amber-50 transition-colors">
                            →
                        </div>
                    </div>
                </div>
            </section>

            {/* Growth Engine - AI Usage */}
            <section className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-200/50 space-y-4">
                <div className="flex items-center justify-between relative z-10">
                    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">AI Content Generation</h4>
                    <span className="text-[10px] text-primary-600 font-bold tracking-widest font-mono leading-none">
                        {userData?.aiPromptsUsedToday || 0} / 20 USED
                    </span>
                </div>
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden border border-slate-100 relative z-10">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(userData?.aiPromptsUsedToday || 0) * 5}%` }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary-500 to-indigo-600 shadow-[0_0_10px_rgba(60,102,242,0.3)]"
                    />
                </div>
                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] leading-none relative z-10">Resets in 4h 12m</p>
            </section>
        </div>
    );
}
