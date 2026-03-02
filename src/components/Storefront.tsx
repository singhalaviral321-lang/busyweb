"use client";
import { Zap, ShoppingBag, MessageSquare, MapPin } from "lucide-react";
import { InventoryItem } from "@/lib/firestore";
import { cn } from "@/lib/utils";

interface StorefrontProps {
    businessName: string;
    category: string;
    tagline?: string;
    address?: string;
    inventory: InventoryItem[];
    ownerPhone?: string; // Standardized for WhatsApp
}

export default function Storefront({
    businessName,
    category,
    tagline = "Quality products at your doorstep.",
    address = "123, Market Street, Mumbai",
    inventory,
    ownerPhone = "919999999999"
}: StorefrontProps) {
    const isGeneralStore = category.toLowerCase() === "general store";

    const generateWhatsAppLink = (selectedItems: InventoryItem[], deliveryAddress: string) => {
        const itemNames = selectedItems.length > 0 ? selectedItems.map(i => i.itemName).join(", ") : "items";
        const message = `Hello Sharmaji, I want to order: ${itemNames}. Delivery Address: ${deliveryAddress}.`;
        return `https://wa.me/${ownerPhone}?text=${encodeURIComponent(message)}`;
    };

    const PriceDisplay = ({ original, discounted }: { original: number; discounted: number }) => {
        if (discounted === 0) {
            return (
                <div className="flex items-center gap-1.5">
                    <span className="text-emerald-600 font-black text-sm uppercase tracking-tighter">🔥 FREE TRIAL</span>
                </div>
            );
        }
        return (
            <div className="flex items-center gap-1.5 overflow-hidden">
                {discounted < original && (
                    <span className="text-slate-400 text-[10px] line-through decoration-slate-300 font-bold decoration-2">₹{original}</span>
                )}
                <span className="text-black font-black text-sm tracking-tight">₹{discounted}</span>
            </div>
        );
    };

    return (
        <div className="bg-white min-h-[560px] rounded-t-[2.5rem] overflow-hidden p-6 space-y-8 text-black pb-10 shadow-inner">
            {/* Store Navigation */}
            <nav className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="font-black text-xl text-slate-900 tracking-tight">
                    {businessName.split(' ')[0]}<span className="text-primary-600">.site</span>
                </div>
                <div className="flex gap-1.5 items-center">
                    <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">LIVE</span>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="space-y-6 text-center pt-4">
                <div className="w-20 h-20 bg-primary-600 rounded-[2rem] mx-auto flex items-center justify-center shadow-2xl shadow-primary-200">
                    <ShoppingBag className="w-10 h-10 text-white" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">{businessName}</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed px-8">{tagline}</p>
                </div>

                {isGeneralStore ? (
                    <a
                        href={generateWhatsAppLink(inventory, address)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-emerald-600 text-white h-16 rounded-2xl flex items-center justify-center gap-3 font-black shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-colors"
                    >
                        <MessageSquare className="w-6 h-6 fill-white" /> Order on WhatsApp
                    </a>
                ) : (
                    <div className="w-full bg-primary-600 text-white h-16 rounded-2xl flex items-center justify-center font-black shadow-lg shadow-primary-100">
                        Inquire Now
                    </div>
                )}
            </div>

            {/* Address Context */}
            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Store Location</p>
                    <p className="text-xs font-bold text-slate-700 leading-tight">{address}</p>
                </div>
            </div>

            {/* Inventory / Product Grid */}
            <div className="space-y-6 pt-4">
                <div className="flex items-center justify-between border-l-4 border-primary-600 pl-3 h-6">
                    <h3 className="font-black text-slate-900 tracking-tight">Our Products</h3>
                    <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest">{inventory.length} ITEMS</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {inventory.map((item) => (
                        <div key={item.id} className="relative aspect-square rounded-[2rem] bg-slate-50 border border-slate-100 p-4 flex flex-col justify-between group overflow-hidden active:scale-95 transition-all">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm border border-slate-50 group-hover:bg-primary-50 transition-colors">
                                <Zap className="w-5 h-5 text-primary-600" />
                            </div>

                            <div className="space-y-1">
                                <h4 className="font-black text-slate-900 leading-none tracking-tight text-xs truncate">{item.itemName}</h4>
                                <PriceDisplay original={item.originalPrice} discounted={item.discountedPrice} />
                            </div>

                            {/* Status Indicator */}
                            {item.status === 'check_stock' && (
                                <div className="absolute top-3 right-3 px-2 py-0.5 bg-amber-100 text-amber-700 text-[8px] font-black uppercase tracking-widest rounded-full">
                                    Low Stock
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Empty placeholder if less than 2 items to show grid intent */}
                    {inventory.length < 1 && [1, 2].map(i => (
                        <div key={i} className="aspect-square rounded-[2rem] bg-slate-50/50 border border-dashed border-slate-200 animate-pulse" />
                    ))}
                </div>
            </div>

            {/* General Disclaimer */}
            <p className="text-center text-[8px] font-black text-slate-300 uppercase tracking-widest leading-none pt-4">
                Generated & Published via Busyweb Engine
            </p>
        </div>
    );
}
