"use client";

import React from "react";
import {
    FileText,
    Building2,
    PenTool,
    Clock,
    FileCheck,
    Users,
    AlertTriangle,
    MessageSquare,
    Circle,
} from "lucide-react";

// ─── Animation variants ──────────────────────────────────────
export const fadeVariants = {
    initial: { opacity: 0, y: 16, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: { opacity: 0, y: -16, filter: "blur(6px)" },
};

export const staggerContainer = {
    animate: { transition: { staggerChildren: 0.08 } },
};

export const staggerItem = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
};

// ─── Icon helper ──────────────────────────────────────────────
const iconMap: Record<string, React.ElementType> = {
    FileText,
    Building2,
    PenTool,
    Clock,
    FileCheck,
    Users,
    AlertTriangle,
    MessageSquare,
};

export function DynamicIcon({
    name,
    className,
}: {
    name: string;
    className?: string;
}) {
    const IconComp = iconMap[name] || Circle;
    return <IconComp className={className} />;
}
