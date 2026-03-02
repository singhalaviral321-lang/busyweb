"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Package, User, Globe, Store } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
    id: string;
    label: string;
    icon: React.ElementType;
    href: string;
}

const navItems: NavItem[] = [
    { id: "home", label: "Dashboard", icon: Home, href: "/dashboard" },
    { id: "inventory", label: "Inventory", icon: Package, href: "/dashboard/inventory" },
    { id: "site", label: "My Site", icon: Globe, href: "/dashboard/site" },
    { id: "profile", label: "Profile", icon: User, href: "/dashboard/profile" },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 flex items-center justify-around px-2 py-4 shadow-2xl z-50 mobile-viewport max-w-sm ml-auto mr-auto transition-all">
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                    <Link
                        key={item.id}
                        href={item.href}
                        className={cn(
                            "flex flex-col items-center gap-1.5 transition-all w-16 group active:scale-95",
                            isActive ? "text-primary-600" : "text-slate-400 hover:text-slate-600"
                        )}
                    >
                        <div className={cn(
                            "p-2 rounded-2xl transition-all duration-300",
                            isActive ? "bg-primary-50 text-primary-600" : "bg-transparent group-hover:bg-slate-50"
                        )}>
                            <item.icon className={cn("w-6 h-6", isActive ? "stroke-[2.5px]" : "stroke-[2px]")} />
                        </div>
                        <span className={cn(
                            "text-[10px] font-black uppercase tracking-widest",
                            isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
                        )}>
                            {item.label}
                        </span>
                    </Link>
                );
            })}
        </nav>
    );
}
