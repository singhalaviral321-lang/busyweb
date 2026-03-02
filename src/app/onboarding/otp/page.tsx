"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { initializeUser } from "@/lib/firestore";

export default function OtpVerification() {
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const handleChange = (index: number, value: string) => {
        if (value.length > 1) value = value[value.length - 1];
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        const verificationCode = otp.join("");
        if (verificationCode.length < 6) return;

        setIsLoading(true);
        setError(null);

        // Task 2: Robust handling for confirmation session session stability
        if (!window.confirmationResult) {
            setError("Session expired. Please try again.");
            setIsLoading(false);
            return;
        }

        try {
            const result = await window.confirmationResult.confirm(verificationCode);
            const user = result.user;

            // Task 3: Initialize Firestore user document on first login
            const userData = await initializeUser(user.uid, user.phoneNumber || localStorage.getItem("temp_phone") || "");
            console.log("Verified UID:", user.uid);

            // Task 3: Redirect to dashboard after OTP verification
            router.push("/dashboard");
        } catch (err: any) {
            // Task 2: Connection-style error handling for verification step
            console.error("OTP Error:", err);
            setError("Connection error. Please check your internet or try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-12">
            <Link href="/onboarding">
                <button className="p-3 bg-slate-100/50 rounded-full hover:bg-slate-200/50 transition-colors">
                    <ChevronLeft className="w-6 h-6 text-slate-600" />
                </button>
            </Link>

            <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Verify Identity</h1>
                <p className="text-slate-500 font-medium">Verify the code from your phone's SMS inbox.</p>
            </div>

            <form onSubmit={handleVerify} className="space-y-8 animate-slide-up">
                <div className="space-y-6">
                    <div className="flex justify-between gap-2.5">
                        {otp.map((digit, idx) => (
                            <input
                                key={idx}
                                ref={(el) => { inputRefs.current[idx] = el; }}
                                type="tel"
                                value={digit}
                                onChange={(e) => handleChange(idx, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(idx, e)}
                                // Task 2: Using black text class consistent with phone login
                                className="w-11 h-14 text-2xl font-black text-center bg-white border border-slate-200 rounded-xl focus:border-primary-500 focus:ring-4 focus:ring-primary-50 ring-offset-2 transition-all text-black"
                                placeholder="-"
                                required
                            />
                        ))}
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-bold animate-slide-up">
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            {error}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <Button size="lg" className="w-full h-16 text-lg" isLoading={isLoading}>
                        Launch Site
                    </Button>
                </div>
            </form>
        </div>
    );
}
