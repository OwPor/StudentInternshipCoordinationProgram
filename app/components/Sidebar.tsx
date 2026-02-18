"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    LayoutDashboard,
    FileText,
    MessageSquare,
    ChevronRight,
    Zap,
    X,
} from "lucide-react";
import {
    Shield,
    GraduationCap,
    Briefcase,
    UserCog,
} from "lucide-react";

import { usePortalStore } from "../store";
import type { UserRole } from "../mockData";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// ─── Role badge colors ────────────────────────────────────────
export const roleConfig: Record<
    UserRole,
    { icon: React.ElementType; color: string; bg: string }
> = {
    Admin: { icon: Shield, color: "text-violet-400", bg: "bg-violet-500/10" },
    Student: { icon: GraduationCap, color: "text-sky-400", bg: "bg-sky-500/10" },
    Company: { icon: Briefcase, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    Faculty: { icon: UserCog, color: "text-amber-400", bg: "bg-amber-500/10" },
};

export default function Sidebar() {
    const { role, setRole, activeView, setActiveView, sidebarOpen, setSidebarOpen, goToLanding } = usePortalStore();
    const RoleIcon = roleConfig[role].icon;

    const navItems = [
        { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
        { id: "documents" as const, label: "Documents", icon: FileText },
        { id: "messages" as const, label: "Messages", icon: MessageSquare },
    ];

    const sidebarContent = (
        <aside className="flex h-full w-64 flex-col border-r border-border/40 bg-card/95 backdrop-blur-xl">
            {/* Logo — click to go back to landing */}
            <div className="flex items-center justify-between border-b border-border/40 px-5 py-5">
                <button
                    onClick={goToLanding}
                    className="flex items-center gap-3 rounded-lg transition-opacity hover:opacity-80"
                >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
                        <Zap className="h-5 w-5 text-primary" />
                    </div>
                    <div className="text-left">
                        <h1 className="text-base font-bold tracking-tight text-foreground">
                            Group 3
                        </h1>
                        <p className="text-[11px] text-muted-foreground">Internship Portal</p>
                    </div>
                </button>
                {/* Close button — mobile only */}
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground lg:hidden"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            {/* Role Switcher */}
            <div className="px-4 py-4">
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Active Role
                </label>
                <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                    <SelectTrigger className="h-11 border-border/50 bg-secondary/50">
                        <div className="flex items-center gap-2">
                            <div className={cn("rounded-md p-1", roleConfig[role].bg)}>
                                <RoleIcon
                                    className={cn("h-4 w-4", roleConfig[role].color)}
                                />
                            </div>
                            <SelectValue />
                        </div>
                    </SelectTrigger>
                    <SelectContent>
                        {(
                            ["Admin", "Student", "Company", "Faculty"] as UserRole[]
                        ).map((r) => {
                            const cfg = roleConfig[r];
                            const Icon = cfg.icon;
                            return (
                                <SelectItem key={r} value={r}>
                                    <div className="flex items-center gap-2">
                                        <Icon className={cn("h-4 w-4", cfg.color)} />
                                        <span>{r}</span>
                                    </div>
                                </SelectItem>
                            );
                        })}
                    </SelectContent>
                </Select>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3">
                {navItems.map((item) => {
                    const isActive = activeView === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id)}
                            className={cn(
                                "group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                                isActive
                                    ? "bg-primary/10 text-primary shadow-sm"
                                    : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "h-[18px] w-[18px] transition-colors",
                                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                                )}
                            />
                            {item.label}
                            {isActive && (
                                <ChevronRight className="ml-auto h-4 w-4 text-primary/60" />
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Footer */}
            <div className="border-t border-border/40 p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                        MS
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">Maria Santos</p>
                        <p className="truncate text-xs text-muted-foreground">BSCS — 4th Year</p>
                    </div>
                </div>
            </div>
        </aside>
    );

    return (
        <>
            {/* Desktop sidebar — always visible at lg+ */}
            <div className="fixed left-0 top-0 z-40 hidden h-screen lg:block">
                {sidebarContent}
            </div>

            {/* Mobile sidebar — slide-in drawer */}
            <AnimatePresence>
                {sidebarOpen && (
                    <>
                        {/* Backdrop overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        />
                        {/* Drawer panel */}
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="fixed left-0 top-0 z-50 h-screen lg:hidden"
                        >
                            {sidebarContent}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
