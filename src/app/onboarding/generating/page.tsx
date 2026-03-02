"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, CheckCircle2, Layout, Zap, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
    { id: 1, label: "Analyzing your business...", icon: Zap, color: "text-blue-500" },
    { id: 2, label: "Designing mobile layouts...", icon: Layout, color: "text-purple-500" },
    { id: 3, label: "Writing catchy content...", icon: Sparkles, color: "text-amber-500" },
    { id: 4, label: "Launching your engine...", icon: Rocket, color: "text-emerald-500" },
];

export default function GeneratingPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const router = useRouter();

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentStep((prev) => {
                if (prev < steps.length - 1) return prev + 1;
                clearInterval(timer);
                return prev;
            });
        }, 2000);

        // After all steps, redirect to preview
        const redirectTimer = setTimeout(() => {
            router.push("/onboarding/preview");
        }, (steps.length + 1) * 2000);

        return () => {
            clearInterval(timer);
            clearTimeout(redirectTimer);
        };
    }, [router]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-12">
            <div className="relative w-40 h-40">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-4 border-dashed border-primary-100"
                />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <div className="w-24 h-24 bg-primary-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl shadow-primary-300">
                        <Sparkles className="w-12 h-12 text-white fill-white" />
                    </div>
                </motion.div>
            </div>

            <div className="space-y-4">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">AI at work...</h1>
                <p className="text-slate-500 font-medium">We're tailoring your website to fit your brand.</p>
            </div>

            <div className="w-full space-y-4 max-w-xs mx-auto">
                {steps.map((step, idx) => (
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{
                            opacity: idx <= currentStep ? 1 : 0.3,
                            y: 0,
                            scale: idx === currentStep ? 1.05 : 1
                        }}
                        className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all"
                    >
                        <div className={`p-2 rounded-lg ${step.color} bg-current/10`}>
                            <step.icon className="w-5 h-5" />
                        </div>
                        <span className="flex-1 text-left font-bold text-slate-700 tracking-tight">{step.label}</span>
                        {idx < currentStep && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                        {idx === currentStep && (
                            <motion.div
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="w-5 h-5 rounded-full border-2 border-primary-500 border-t-transparent animate-spin"
                            />
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
