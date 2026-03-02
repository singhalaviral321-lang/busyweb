"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Storefront from "@/components/Storefront";
import { InventoryItem } from "@/lib/firestore";

const mockInventory: InventoryItem[] = [
    { id: "1", itemName: "Screwdriver Set", originalPrice: 499, discountedPrice: 299, category: "Tools", status: "available" },
    { id: "2", itemName: "LED Bulb 9W", originalPrice: 199, discountedPrice: 99, category: "Electrical", status: "available" },
    { id: "3", itemName: "Grip Tape 5m", originalPrice: 249, discountedPrice: 149, category: "Hardware", status: "check_stock" },
    { id: "4", itemName: "Magic Cleaner", originalPrice: 50, discountedPrice: 0, category: "Home", status: "available" }, // FREE TRIAL
];

export default function OnboardingPreview() {
    const [businessName, setBusinessName] = useState("Ramesh Hardware & Tools");
    const [businessCategory, setBusinessCategory] = useState("General Store");
    const router = useRouter();

    useEffect(() => {
        setBusinessName(localStorage.getItem("business_name") || "Ramesh Hardware & Tools");
        setBusinessCategory(localStorage.getItem("business_category") || "General Store");
    }, []);

    return (
        <div className="space-y-6 pb-32 animate-fade-in px-6 py-8 mobile-viewport max-w-sm ml-auto mr-auto">
            {/* Simulation Header */}
            <header className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none">AI Generated</p>
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Your Site</h1>
                        <div className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 border border-primary-100 text-[10px] font-black uppercase tracking-widest shadow-sm">Preview</div>
                    </div>
                </div>
            </header>

            {/* Website Simulator Viewport */}
            <div className="relative p-1 rounded-[3rem] bg-slate-900 border-4 border-slate-800 shadow-2xl shadow-slate-300 min-h-[580px] overflow-hidden group scale-95 origin-top">
                <div className="absolute top-0 left-0 right-0 h-8 bg-slate-800 flex items-center justify-center p-2">
                    <div className="w-20 h-4 bg-slate-900 rounded-full" />
                </div>

                {/* Modular Storefront Component */}
                <div className="mt-8">
                    <Storefront
                        businessName={businessName}
                        category={businessCategory}
                        inventory={mockInventory}
                    />
                </div>
            </div>

            {/* Conversion Banner */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-100 mobile-viewport max-w-sm ml-auto mr-auto shadow-[0_-10px_40px_rgba(0,0,0,0.05)] z-50">
                <div className="space-y-4">
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <span>Ready to Go Live</span>
                        <span className="text-primary-600 font-black">₹499/Year</span>
                    </div>
                    <Button
                        size="lg"
                        className="w-full h-16 text-lg font-black tracking-tight flex items-center gap-3 animate-bounce bg-blue-600 text-white"
                        onClick={() => router.push("/onboarding/payment")}
                    >
                        Go Live Now <Rocket className="w-5 h-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
