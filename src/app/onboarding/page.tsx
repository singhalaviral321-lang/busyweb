"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from "firebase/auth";

// Expose standard window types
declare global {
    interface Window {
        recaptchaVerifier: RecaptchaVerifier;
        confirmationResult: ConfirmationResult;
    }
}

export default function PhoneInput() {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Task 2: Strict 10-digit validation
        if (phoneNumber.length !== 10) {
            setError("Invalid number. Please enter a 10-digit number.");
            return;
        }

        setIsLoading(true);

        // Task 2: Formatting strictly as +91 followed by 10 digits
        const formattedPhone = `+91${phoneNumber}`;

        try {
            // Task 2: Ensure reCAPTCHA initialized precisely
            if (!window.recaptchaVerifier) {
                window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                    size: "invisible"
                });
            }

            const confirmation = await signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier);
            window.confirmationResult = confirmation;

            // Persist the number for subsequent Firestore initialization
            localStorage.setItem("temp_phone", formattedPhone);

            router.push("/onboarding/otp");
        } catch (err: any) {
            // Task 2: Precise user-facing error catching for runtime stability
            console.error("Firebase Auth Error:", err);
            setError("Connection error. Please check your internet or try again.");
            setIsLoading(false);

            // Re-initialize recaptcha on error for retry
            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.clear();
            }
        }
    };

    return (
        <div className="space-y-12">
            <Link href="/">
                <button className="p-3 bg-slate-100/50 rounded-full hover:bg-slate-200/50 transition-colors">
                    <ChevronLeft className="w-6 h-6 text-slate-600" />
                </button>
            </Link>

            <div className="space-y-2">
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">What's your number?</h1>
                <p className="text-slate-500 font-medium">Verify your identity to launch your site.</p>
            </div>

            <form onSubmit={handleSendOtp} className="space-y-8 animate-slide-up">
                <div className="space-y-4">
                    <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-slate-400 group-focus-within:text-primary-500">+91</span>
                        <input
                            type="tel"
                            value={phoneNumber}
                            // Task 2: Limit input to exactly 10 digits
                            maxLength={10}
                            onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                            // Task 2: Fix visibility and placeholder color for mobile screens
                            className="w-full text-xl font-bold pl-16 pr-4 py-5 bg-white border border-slate-200 rounded-premium shadow-sm focus:border-primary-500 focus:ring-4 focus:ring-primary-50 ring-offset-2 tracking-[0.2em] text-black placeholder-gray-500"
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
                    Send OTP Code
                </Button>
            </form>

            <p className="text-center text-xs text-slate-400 font-medium px-4 leading-relaxed">
                By continuing, you agree to access your digital storefront securely via OTP.
            </p>
        </div>
    );
}
