"use client";
import { useState } from "react";
import { User, MapPin, Palette, FileText, ChevronRight, Store, ShieldCheck, CreditCard, HelpCircle, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
    const [profile, setProfile] = useState({
        businessName: "Ramesh Hardware",
        address: "B-22, Okhla Phase III, New Delhi",
        themeColor: "indigo",
        aboutUs: "Providing the best quality hardware for 25 years.",
    });
    const router = useRouter();

    const handleLogout = () => {
        localStorage.clear();
        router.push("/");
    };

    return (
        <div className="space-y-8 animate-slide-up pb-10">
            {/* Profile Header */}
            <header className="flex flex-col items-center justify-center space-y-4 pt-10">
                <div className="w-24 h-24 rounded-[2.5rem] bg-primary-600 flex items-center justify-center shadow-xl shadow-primary-200">
                    <Store className="w-12 h-12 text-white fill-white" />
                </div>
                <div className="text-center space-y-1">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">{profile.businessName}</h1>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Free Plan • Basic Account</p>
                </div>
            </header>

            {/* Account Progress */}
            <div className="p-6 rounded-premium bg-primary-50 border border-primary-100 shadow-sm space-y-4 relative overflow-hidden group active:bg-primary-100 transition-all cursor-pointer">
                <div className="flex items-center justify-between relative z-10">
                    <h4 className="text-xs font-black uppercase text-primary-700 tracking-widest">Account Status</h4>
                    <span className="text-[10px] text-primary-600 font-black tracking-widest font-mono uppercase">75% COMPLETE</span>
                </div>
                <div className="w-full h-2 bg-primary-200/50 rounded-full overflow-hidden border border-primary-200/50 shadow-inner relative z-10">
                    <div className="h-full bg-primary-600 w-3/4 shadow-[0_0_10px_rgba(60,102,242,0.5)]" />
                </div>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none relative z-10">✨ Complete setup for Pro features</p>
            </div>

            {/* Profile Sections */}
            <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest px-2">Shop Details</h4>
                <div className="bg-white border border-slate-100 rounded-premium shadow-sm overflow-hidden animate-slide-up">
                    <ProfileMenuItem icon={MapPin} label="Address" value={profile.address} color="text-blue-500" bg="bg-blue-50" />
                    <ProfileMenuItem icon={Palette} label="Theme" value={profile.themeColor} color="text-indigo-500" bg="bg-indigo-50" />
                    <ProfileMenuItem icon={FileText} label="About Us" value={profile.aboutUs} color="text-amber-500" bg="bg-amber-50" />
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-slate-400 tracking-widest px-2">Support & Legal</h4>
                <div className="bg-white border border-slate-100 rounded-premium shadow-sm overflow-hidden animate-slide-up">
                    <ProfileMenuItem icon={ShieldCheck} label="Security" value="Update PIN" color="text-emerald-500" bg="bg-emerald-50" />
                    <ProfileMenuItem icon={CreditCard} label="Billing" value="Manage Plan" color="text-purple-500" bg="bg-purple-50" />
                    <ProfileMenuItem icon={HelpCircle} label="Help & FAQ" value="Ask Anything" color="text-slate-500" bg="bg-slate-50" />
                </div>
            </div>

            <Button onClick={handleLogout} variant="danger" className="w-full h-16 text-lg tracking-tight font-black flex items-center gap-3">
                <LogOut className="w-6 h-6 stroke-[3px]" /> Log Out
            </Button>
        </div>
    );
}

interface ProfileMenuItemProps {
    icon: React.ElementType;
    label: string;
    value: string;
    color: string;
    bg: string;
}

function ProfileMenuItem({ icon: Icon, label, value, color, bg }: ProfileMenuItemProps) {
    return (
        <div className="flex items-center justify-between p-5 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-all cursor-pointer group active:scale-[0.98]">
            <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", bg)}>
                    <Icon className={cn("w-6 h-6", color)} />
                </div>
                <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none">{label}</p>
                    <p className="font-bold text-slate-800 tracking-tight mt-1 line-clamp-1">{value}</p>
                </div>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
        </div>
    );
}
