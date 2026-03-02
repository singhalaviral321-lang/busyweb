"use client";
import { useEffect, useState } from "react";
import { Share2, Edit3, Palette } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Storefront from "@/components/Storefront";
import { InventoryItem } from "@/lib/firestore";

const mockInventory: InventoryItem[] = [
    { id: "1", itemName: "Screwdriver Set", originalPrice: 499, discountedPrice: 299, category: "Tools", status: "available" },
    { id: "2", itemName: "LED Bulb 9W", originalPrice: 199, discountedPrice: 99, category: "Electrical", status: "available" },
    { id: "3", itemName: "Grip Tape 5m", originalPrice: 249, discountedPrice: 149, category: "Hardware", status: "check_stock" },
    { id: "4", itemName: "Magic Cleaner", originalPrice: 50, discountedPrice: 0, category: "Home", status: "available" },
];

export default function SitePreview() {
    const [businessName, setBusinessName] = useState("Ramesh Hardware");
    const [businessCategory, setBusinessCategory] = useState("General Store");

    useEffect(() => {
        setBusinessName(localStorage.getItem("business_name") || "Ramesh Hardware");
        setBusinessCategory(localStorage.getItem("business_category") || "General Store");
    }, []);

    return (
        <div className="space-y-6 pb-32">
            {/* Simulation Header */}
            <header className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest leading-none">Your Live Site</p>
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Preview</h1>
                        <div className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-black uppercase tracking-widest shadow-sm">Active</div>
                    </div>
                </div>
                <Button size="icon" className="w-12 h-12 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    <Share2 className="w-5 h-5 text-slate-600" />
                </Button>
            </header>

            {/* Website Simulator Viewport */}
            <div className="relative p-1 rounded-[3rem] bg-slate-900 border-4 border-slate-800 shadow-2xl shadow-slate-300 min-h-[600px] overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-8 bg-slate-800 flex items-center justify-center p-2">
                    <div className="w-20 h-4 bg-slate-900 rounded-full flex items-center justify-center">
                        <div className="w-1 h-1 bg-slate-700 rounded-full mr-1" />
                        <div className="w-10 h-0.5 bg-slate-700/50 rounded-full" />
                    </div>
                </div>

                {/* Modular Storefront Component */}
                <div className="mt-8 h-full overflow-hidden">
                    <Storefront
                        businessName={businessName}
                        category={businessCategory}
                        inventory={mockInventory}
                    />
                </div>
            </div>

            {/* Editor Controls Overlay */}
            <div className="fixed bottom-24 left-0 right-0 p-4 mobile-viewport max-w-sm ml-auto mr-auto transition-all z-40">
                <div className="flex items-center justify-center gap-3">
                    <Button className="bg-white border border-slate-200 shadow-xl text-slate-700 h-14 gap-2 px-6 rounded-premium active:scale-95 font-bold">
                        <Edit3 className="w-5 h-5" /> Edit site
                    </Button>
                    <Button className="bg-slate-900 text-white shadow-xl h-14 gap-2 px-6 rounded-premium active:scale-95 font-bold">
                        <Palette className="w-5 h-5" /> Theme
                    </Button>
                </div>
            </div>
        </div>
    );
}
