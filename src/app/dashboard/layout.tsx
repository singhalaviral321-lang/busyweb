import { BottomNav } from "@/components/dashboard/BottomNav";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col min-h-screen pb-24 animate-fade-in bg-slate-50">
            <div className="flex-1 w-full max-w-sm mx-auto p-6 animate-slide-up">
                {children}
            </div>
            <BottomNav />
        </div>
    );
}
