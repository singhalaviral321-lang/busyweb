"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, Zap, AlertCircle } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { UserDoc, getUserDoc } from "@/lib/firestore";
import { RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged } from "firebase/auth";

export default function LoginPage() {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Task 2: Strict validation for login consistency
        if (phoneNumber.length !== 10) {
            setError("Invalid number. Please enter a 10-digit number.");
            return;
        }

        setIsLoading(true);

        const formattedPhone = `+91${phoneNumber}`;

        try {
            // Task 1 & 2: Real Auth initialization
            if (!window.recaptchaVerifier) {
                window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                    size: "invisible"
                });
            }

            const confirmation = await signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier);
            window.confirmationResult = confirmation;
            localStorage.setItem("temp_phone", formattedPhone);
            router.push("/onboarding/otp");
        } catch (err: any) {
            // Task 2: Runtime stability for auth calls
            console.error("Login Error:", err);
            setError("Connection error. Please check your internet or try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col min-h-screen px-6 py-12 animate-fade-in bg-white">
            <Link href="/">
                <button className="p-3 bg-slate-100/50 rounded-full hover:bg-slate-200/50 transition-colors mb-12">
                    <ChevronLeft className="w-6 h-6 text-slate-600" />
                </button>
            </Link>

            <div className="flex-1 space-y-12">
                <div className="space-y-4">
                    <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-100">
                        <Zap className="w-8 h-8 text-white fill-white" />
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
                    <p className="text-slate-500 font-medium">Log in to manage your digital storefront.</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-8 animate-slide-up">
                    <div className="space-y-4">
                        <div className="relative group">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400 group-focus-within:text-primary-500">+91</span>
                            <input
                                type="tel"
                                value={phoneNumber}
                                // Task 2: Correcting visibility and length and background for login consistency
                                maxLength={10}
                                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                                className="w-full text-xl font-bold pl-16 pr-4 py-5 bg-white border border-slate-200 rounded-premium shadow-sm focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-50 ring-offset-2 tracking-[0.2em] text-black placeholder-gray-500"
                                placeholder="00000 00000"
                                autoFocus
                                required
                            />
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-bold animate-slide-up">
                                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                                {error}
                            </div>
                        )}
                    </div>

                    <div id="recaptcha-container"></div>

                    <Button size="lg" className="w-full h-16 text-lg bg-blue-600 text-white font-black hover:bg-blue-700" isLoading={isLoading}>
                        Login Securely
                    </Button>
                </form>
            </div>

            <footer className="text-center py-6 text-slate-400 text-xs font-bold uppercase tracking-widest leading-none">
                Powered by Busyweb Engine
            </footer>
        </div>
    );
}
