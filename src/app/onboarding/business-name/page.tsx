"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, Camera, FileText, Loader2, Sparkles, Edit3, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { updateAiDictionary } from "@/lib/firestore";

export default function DataInput() {
    const [isScanning, setIsScanning] = useState<"board" | "card" | null>(null);
    const [completed, setCompleted] = useState({ board: false, card: false });
    const [detectedCategory, setDetectedCategory] = useState<string>("");
    const [isCategorizing, setIsCategorizing] = useState(false);
    const [isEditingCategory, setIsEditingCategory] = useState(false);
    const [scannedItems, setScannedItems] = useState<string[]>([]);
    const router = useRouter();

    const handleSimulatedScan = async (type: "board" | "card") => {
        setIsScanning(type);

        // Simulate photo/upload scan
        setTimeout(async () => {
            setIsScanning(null);
            setCompleted(prev => ({ ...prev, [type]: true }));

            if (type === "board") {
                localStorage.setItem("business_name", "Ramesh General Store");
            } else {
                const mockItems = ["Parle-G 200g", "Maggi 6-pack", "Dettol Soap 75g", "TATA Salt 1kg", "Wheel Powder 1kg"];
                setScannedItems(mockItems);
                setIsCategorizing(true);

                // Task 1: The Free LLM Integration call
                try {
                    const res = await fetch("/api/categorize", {
                        method: "POST",
                        body: JSON.stringify({ items: mockItems }),
                        headers: { "Content-Type": "application/json" }
                    });
                    const data = await res.json();
                    setDetectedCategory(data.category);
                    localStorage.setItem("business_category", data.category);
                } catch (e) {
                    setDetectedCategory("General Store");
                } finally {
                    setIsCategorizing(false);
                }
            }
        }, 2000);
    };

    const handleManualCategoryUpdate = async (newVal: string) => {
        setDetectedCategory(newVal);
        localStorage.setItem("business_category", newVal);
    };

    const handleNext = async () => {
        if (completed.board && completed.card) {
            // Task 3: The Memory Loop - Save correction the AI dictionary if user edited
            // In a real app we'd trigger this only if it changed, but for the MVP learning engine:
            if (scannedItems.length > 0) {
                const mapping: Record<string, string> = {};
                scannedItems.forEach(item => {
                    mapping[item] = detectedCategory;
                });
                await updateAiDictionary(mapping);
            }
            router.push("/onboarding/generating");
        }
    };

    return (
        <div className="space-y-12">
            <Link href="/onboarding/otp">
                <button className="p-3 bg-slate-100/50 rounded-full hover:bg-slate-200/50 transition-colors">
                    <ChevronLeft className="w-6 h-6 text-slate-600" />
                </button>
            </Link>

            <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Setup Your Shop</h1>
                <p className="text-slate-500 font-medium tracking-tight">Zero typing. Just a photo of your board & items.</p>
            </div>

            <div className="space-y-6 animate-slide-up pb-24">
                {/* Shop Board Button */}
                <button
                    onClick={() => handleSimulatedScan("board")}
                    disabled={isScanning !== null || completed.board}
                    className={cn(
                        "w-full flex flex-col items-center justify-center gap-4 p-8 rounded-[3rem] border-4 border-dashed transition-all active:scale-95",
                        completed.board
                            ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                            : "bg-white border-slate-100 text-slate-400 hover:border-primary-200 hover:bg-primary-50/30"
                    )}
                >
                    {isScanning === "board" ? (
                        <>
                            <Loader2 className="w-12 h-12 animate-spin text-primary-500" />
                            <span className="text-xl font-black tracking-tight animate-pulse text-primary-600 uppercase">Scanning Board...</span>
                        </>
                    ) : completed.board ? (
                        <div className="text-center space-y-3">
                            <div className="w-16 h-16 bg-emerald-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-emerald-100">
                                <CheckCircle2 className="w-8 h-8 text-white" />
                            </div>
                            <div className="space-y-1">
                                <span className="block text-xl font-black tracking-tight text-emerald-700 uppercase">Shop Board Detected</span>
                                <span className="text-xs font-bold text-emerald-600/70 uppercase tracking-[0.2em] italic">"Ramesh General Store"</span>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="w-16 h-16 bg-white shadow-xl shadow-slate-200/50 text-slate-400 rounded-3xl flex items-center justify-center border border-slate-100 mb-2">
                                <Camera className="w-8 h-8" />
                            </div>
                            <span className="text-xl font-black tracking-tight text-slate-700 uppercase">Upload Shop Board</span>
                        </>
                    )}
                </button>

                {/* Rate Card Button + LLM Recognition UI */}
                <div className="space-y-4">
                    <button
                        onClick={() => handleSimulatedScan("card")}
                        disabled={isScanning !== null || completed.card}
                        className={cn(
                            "w-full flex flex-col items-center justify-center gap-4 p-8 rounded-[3rem] border-4 border-dashed transition-all active:scale-95",
                            completed.card
                                ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                                : "bg-white border-slate-100 text-slate-400 hover:border-primary-200 hover:bg-primary-50/30"
                        )}
                    >
                        {isScanning === "card" ? (
                            <>
                                <Loader2 className="w-12 h-12 animate-spin text-primary-500" />
                                <span className="text-xl font-black tracking-tight animate-pulse text-primary-600 uppercase">Reading Items...</span>
                            </>
                        ) : completed.card ? (
                            <div className="text-center space-y-3">
                                <div className="w-16 h-16 bg-emerald-500 rounded-3xl mx-auto flex items-center justify-center shadow-lg shadow-emerald-100">
                                    <FileText className="w-8 h-8 text-white" />
                                </div>
                                <div className="space-y-1">
                                    <span className="block text-xl font-black tracking-tight text-emerald-700 uppercase tracking-tight">Inventory Scanned</span>
                                    <span className="text-xs font-bold text-emerald-600/70 uppercase tracking-[0.2em] italic">5 Items Identified</span>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="w-16 h-16 bg-white shadow-xl shadow-slate-200/50 text-slate-400 rounded-3xl flex items-center justify-center border border-slate-100 mb-2">
                                    <FileText className="w-8 h-8" />
                                </div>
                                <span className="text-xl font-black tracking-tight text-slate-700 uppercase">Upload Rate Card</span>
                            </>
                        )}
                    </button>

                    {/* Task 3: User Correction UI (Detection Feedback) */}
                    {(isCategorizing || detectedCategory) && (
                        <div className="p-6 rounded-[2.5rem] bg-indigo-50 border-2 border-indigo-100 animate-slide-up">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
                                    <span className="text-[10px] font-black uppercase text-indigo-600 tracking-[0.2em]">AI Detection Engine</span>
                                </div>
                                {isCategorizing && <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />}
                            </div>

                            <div className="space-y-4">
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Detected Shop Category</p>
                                    <div className="flex items-center gap-2 group relative">
                                        {isEditingCategory ? (
                                            <input
                                                type="text"
                                                value={detectedCategory}
                                                onChange={(e) => handleManualCategoryUpdate(e.target.value)}
                                                onBlur={() => setIsEditingCategory(false)}
                                                className="w-full text-xl font-black text-indigo-900 bg-white border-2 border-indigo-200 rounded-2xl p-4 focus:ring-4 focus:ring-indigo-100 transition-all outline-none"
                                                autoFocus
                                            />
                                        ) : (
                                            <div
                                                onClick={() => setIsEditingCategory(true)}
                                                className="w-full text-xl font-black text-indigo-900 bg-white/50 p-4 rounded-2xl flex items-center justify-between cursor-pointer border border-transparent hover:border-indigo-200 transition-all"
                                            >
                                                {detectedCategory || "Categorizing..."}
                                                <Edit3 className="w-5 h-5 text-indigo-300 group-hover:text-indigo-600" />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-relaxed text-center px-4 italic">
                                    "Tap to correct if the AI is wrong. Your feedback trains the engine."
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white/80 backdrop-blur-md border-t border-slate-100 mobile-viewport max-w-sm ml-auto mr-auto z-40">
                <Button
                    size="lg"
                    className="w-full h-16 text-lg font-black tracking-tight uppercase"
                    disabled={!completed.board || !completed.card || isCategorizing}
                    onClick={handleNext}
                >
                    {isCategorizing ? "Categorizing Items..." : "Build My AI Website"}
                </Button>
            </div>
        </div>
    );
}
