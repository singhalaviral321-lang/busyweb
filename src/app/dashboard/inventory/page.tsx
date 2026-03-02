"use client";
import { useState, useEffect } from "react";
import { Plus, Search, Filter, EllipsisVertical, Package, ShoppingBag, ShieldCheck, HelpCircle, CheckCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { getInventory, updateInventory, InventoryItem } from "@/lib/firestore";
import { onAuthStateChanged } from "firebase/auth";

const mockInventory: InventoryItem[] = [
    { id: "1", itemName: "Screwdriver Set", price: 299, category: "Tools", status: "available" },
    { id: "2", itemName: "LED Bulb 9W", price: 99, category: "Electrical", status: "available" },
    { id: "3", itemName: "Grip Tape 5m", price: 149, category: "Hardware", status: "check_stock" },
];

export default function InventoryPage() {
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [search, setSearch] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [showBanner, setShowBanner] = useState(false);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (user) => {
            if (user) {
                setUserId(user.uid);
                const data = await getInventory(user.uid);
                setItems(data.length > 0 ? data : mockInventory);
            } else {
                setItems(mockInventory);
            }
        });
        return () => unsub();
    }, []);

    const filteredItems = items.filter(item =>
        item.itemName.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase())
    );

    const handleSave = async () => {
        if (!userId) return;
        setIsSaving(true);
        try {
            await updateInventory(userId, items);
            setShowBanner(true);
            setTimeout(() => setShowBanner(false), 5000);
        } catch (err) {
            console.error("Save error:", err);
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="space-y-6 relative">
            {/* Save Status Banner */}
            {showBanner && (
                <div className="fixed top-6 left-6 right-6 z-[60] animate-slide-up mobile-viewport max-w-sm ml-auto mr-auto px-1">
                    <div className="p-4 bg-emerald-600 text-white rounded-premium shadow-2xl flex items-center justify-between border border-emerald-500/50">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="w-5 h-5" />
                            <div className="space-y-0.5">
                                <p className="font-bold text-sm">Changes saved!</p>
                                <p className="text-[10px] uppercase font-black tracking-widest text-emerald-100">Busyweb live sync in 4 hours</p>
                            </div>
                        </div>
                        <RefreshCw className="w-4 h-4" />
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="flex items-center justify-between">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Inventory</h1>
                <Button onClick={handleSave} isLoading={isSaving} className="px-6 h-12 bg-slate-900 rounded-2xl shadow-lg font-black text-sm uppercase tracking-widest">
                    {isSaving ? "" : "Save Changes"}
                </Button>
            </header>

            {/* Search & Filter */}
            <div className="flex gap-3">
                <div className="relative flex-1 group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search items..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-premium shadow-sm focus:border-primary-500 focus:ring-4 focus:ring-primary-50 ring-offset-2 transition-all"
                    />
                </div>
            </div>

            {/* Inventory List */}
            <div className="space-y-4 animate-slide-up pb-10">
                {filteredItems.map((item) => (
                    <div key={item.id} className="p-5 bg-white border border-slate-100 rounded-premium shadow-sm flex items-center justify-between group active:bg-slate-50 transition-all cursor-pointer">
                        <div className="flex items-center gap-4 text-left">
                            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center bg-slate-50 text-slate-400",
                                item.category === 'Tools' ? 'bg-blue-50 text-blue-500' : ''
                            )}>
                                <Package className="w-7 h-7" />
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-black text-slate-900 leading-tight tracking-tight">{item.itemName}</h4>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{item.category}</span>
                                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                                    <span className="text-primary-600 font-black tracking-tight self-end text-sm">₹{item.price}</span>
                                </div>
                            </div>
                        </div>
                        <EllipsisVertical className="w-5 h-5 text-slate-400" />
                    </div>
                ))}

                {/* Simple Add Trigger */}
                <Button variant="ghost" className="w-full h-16 border-2 border-dashed border-slate-200 rounded-premium text-slate-400 font-bold gap-2">
                    <Plus className="w-5 h-5" /> Add Item
                </Button>
            </div>
        </div>
    );
}
