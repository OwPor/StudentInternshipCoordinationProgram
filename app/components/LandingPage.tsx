"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    ArrowRight,
    GraduationCap,
    Workflow,
    BarChart3,
    BookOpen,
    MessageSquare,
    ShieldCheck,
    Globe,
} from "lucide-react";

import { usePortalStore } from "../store";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const landingFeatures = [
    {
        icon: Workflow,
        title: "Automated Workflows",
        description: "Streamline document approvals, endorsements, and evaluations with intelligent routing.",
        color: "text-violet-400",
        bg: "bg-violet-500/10",
        border: "border-violet-500/20",
    },
    {
        icon: BarChart3,
        title: "Real-Time Analytics",
        description: "Track department-wide progress, bottlenecks, and completion rates in one glance.",
        color: "text-sky-400",
        bg: "bg-sky-500/10",
        border: "border-sky-500/20",
    },
    {
        icon: BookOpen,
        title: "Source of Truth Library",
        description: "A single, versioned hub for all official handbooks — no more conflicting instructions.",
        color: "text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
    },
    {
        icon: MessageSquare,
        title: "Unified Communication",
        description: "Replace scattered emails with a centralized feed for coordinators, supervisors, and students.",
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
    },
    {
        icon: ShieldCheck,
        title: "Role-Based Access",
        description: "Tailored dashboards for Admins, Students, Companies, and Faculty coordinators.",
        color: "text-rose-400",
        bg: "bg-rose-500/10",
        border: "border-rose-500/20",
    },
    {
        icon: Globe,
        title: "Anywhere Access",
        description: "Fully responsive design works beautifully on desktop, tablet, and mobile devices.",
        color: "text-teal-400",
        bg: "bg-teal-500/10",
        border: "border-teal-500/20",
    },
];

const landingStats = [
    { value: "1,800+", label: "WMSU Interns Deployed" },
    { value: "98%", label: "On-time Completion" },
    { value: "60+", label: "Industry Partners" },
    { value: "9", label: "WMSU Colleges" },
];

export default function LandingPage() {
    const { enterPortal } = usePortalStore();

    return (
        <div className="relative min-h-screen overflow-hidden bg-background">
            {/* Gradient background effects */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full bg-primary/[0.07] blur-[120px]" />
                <div className="absolute -bottom-1/4 -right-1/4 h-[500px] w-[500px] rounded-full bg-violet-500/[0.07] blur-[120px]" />
                <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.05] blur-[100px]" />
            </div>

            {/* Navbar */}
            <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5"
            >
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20 shadow-lg shadow-primary/10 sm:h-10 sm:w-10">
                        <GraduationCap className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <span className="text-base font-bold leading-none tracking-tight text-foreground sm:text-lg">WMSU</span>
                        <span className="ml-1 text-base font-light tracking-tight text-muted-foreground sm:ml-1.5 sm:text-lg">Group 3</span>
                    </div>
                </div>
                <div className="hidden items-center gap-8 md:flex">
                    <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</a>
                    <a href="#stats" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Impact</a>
                    <a href="#cta" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Get Started</a>
                </div>
                <Button onClick={enterPortal} size="sm" className="gap-1.5 px-3 text-xs shadow-lg shadow-primary/20 sm:gap-2 sm:px-4 sm:text-sm">
                    Open Portal <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Button>
            </motion.nav>

            {/* Hero Section */}
            <section className="relative z-10 mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 md:pt-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="text-center"
                >
                    <Badge className="mb-6 border-primary/20 bg-primary/5 text-primary">
                        Western Mindanao State University
                    </Badge>

                    <h1 className="mx-auto max-w-4xl text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-7xl">
                        <span className="bg-gradient-to-r from-primary via-violet-400 to-sky-400 bg-clip-text text-transparent">
                            Student Internship Coordination Program
                        </span>
                    </h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg"
                    >
                        WMSU&apos;s official Student Internship Coordination Program &mdash; replacing scattered paperwork,
                        conflicting instructions, and missed deadlines with one unified platform for students,
                        coordinators, and industry partners across all colleges.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
                    >
                        <Button
                            onClick={enterPortal}
                            size="lg"
                            className="w-full gap-2 rounded-xl px-6 text-sm shadow-xl shadow-primary/25 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 sm:w-auto sm:px-8 sm:text-base"
                        >
                            Enter the Portal
                            <ArrowRight className="h-5 w-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="w-full gap-2 rounded-xl border-border/50 px-6 text-sm sm:w-auto sm:px-8 sm:text-base"
                            onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            Explore Features
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Hero dashboard preview */}
                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.9, delay: 0.9 }}
                    className="mx-auto mt-10 max-w-5xl sm:mt-16"
                >
                    <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/50 p-1 shadow-2xl shadow-primary/5 backdrop-blur-sm">
                        <div className="rounded-xl border border-border/30 bg-card p-4 sm:p-6">
                            {/* Mock dashboard header */}
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex gap-1.5">
                                    <div className="h-3 w-3 rounded-full bg-red-500/70" />
                                    <div className="h-3 w-3 rounded-full bg-amber-500/70" />
                                    <div className="h-3 w-3 rounded-full bg-emerald-500/70" />
                                </div>
                                <div className="hidden flex-1 rounded-md bg-secondary/50 px-3 py-1.5 sm:block">
                                    <span className="text-[11px] text-muted-foreground">internship.wmsu.edu.ph/dashboard</span>
                                </div>
                            </div>
                            {/* Mock dashboard content */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-3">
                                {[
                                    { label: "Late Submissions", value: "12", color: "text-red-400", glow: true },
                                    { label: "Pending Approvals", value: "8", color: "text-amber-400", glow: false },
                                    { label: "Active Interns", value: "156", color: "text-emerald-400", glow: false },
                                ].map((card) => (
                                    <div
                                        key={card.label}
                                        className={cn(
                                            "rounded-lg border border-border/40 bg-secondary/30 p-3 sm:p-4",
                                            card.glow && "badge-glow-red border-red-500/30"
                                        )}
                                    >
                                        <p className={cn("text-base font-bold sm:text-xl md:text-2xl", card.color)}>{card.value}</p>
                                        <p className="text-[8px] text-muted-foreground sm:text-[10px] md:text-xs">{card.label}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-2 grid grid-cols-5 gap-2 sm:mt-3 sm:gap-3">
                                <div className="col-span-3 h-20 rounded-lg border border-border/30 bg-secondary/20 sm:h-32 md:h-40" />
                                <div className="col-span-2 h-20 rounded-lg border border-border/30 bg-secondary/20 sm:h-32 md:h-40" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Features Section */}
            <section id="features" className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <Badge className="mb-4 border-primary/20 bg-primary/5 text-primary">Platform Features</Badge>
                    <h2 className="text-xl font-bold text-foreground sm:text-3xl md:text-4xl">Built for how WMSU runs internships</h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
                        Purpose-built tools for every stakeholder — from OJT coordinators to industry supervisors.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {landingFeatures.map((feat, idx) => (
                        <motion.div
                            key={feat.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                        >
                            <Card className={cn("group h-full border transition-all duration-300 hover:scale-[1.02] hover:shadow-lg", feat.border, "hover:shadow-primary/5")}>
                                <CardContent className="p-4 sm:p-6">
                                    <div className={cn("mb-4 inline-flex rounded-xl p-3", feat.bg)}>
                                        <feat.icon className={cn("h-6 w-6", feat.color)} />
                                    </div>
                                    <h3 className="mb-2 text-base font-semibold text-foreground">{feat.title}</h3>
                                    <p className="text-sm leading-relaxed text-muted-foreground">{feat.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Stats Strip */}
            <section id="stats" className="relative z-10 border-y border-border/30 bg-card/30 backdrop-blur-sm">
                <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-10 sm:gap-8 sm:px-6 sm:py-14 md:grid-cols-4">
                    {landingStats.map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="text-center"
                        >
                            <p className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">{stat.value}</p>
                            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section id="cta" className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-violet-500/5 to-sky-500/10 p-6 text-center sm:p-10 md:p-16"
                >
                    <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-[80px]" />
                    <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-violet-500/10 blur-[80px]" />

                    <h2 className="relative text-xl font-bold text-foreground sm:text-2xl md:text-4xl">
                        Ready to experience the future of WMSU internships?
                    </h2>
                    <p className="relative mx-auto mt-4 max-w-lg text-sm text-muted-foreground sm:text-base">
                        See how Group 3 brings together every college, coordinator, and company partner into one seamless workflow — from endorsement to final evaluation.
                    </p>
                    <Button
                        onClick={enterPortal}
                        size="lg"
                        className="relative mt-6 gap-2 rounded-xl px-8 text-sm shadow-xl shadow-primary/25 transition-all hover:shadow-2xl hover:shadow-primary/30 sm:mt-8 sm:px-10 sm:text-base"
                    >
                        Launch Portal
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 border-t border-border/30 py-8">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:gap-4 sm:px-6">
                    <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-primary" />
                        <span className="text-xs font-semibold text-foreground sm:text-sm">WMSU Group 3 — Student Internship Coordination Program</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} Western Mindanao State University. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
