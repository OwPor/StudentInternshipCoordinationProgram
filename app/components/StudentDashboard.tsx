"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    AlertTriangle,
    Upload,
    FileText,
    CheckCircle2,
    Send,
} from "lucide-react";

import { staggerContainer, staggerItem, DynamicIcon } from "./shared";
import { timelineEvents, messages } from "../mockData";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function StudentDashboard() {
    return (
        <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-6"
        >
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Personal Timeline */}
                <motion.div variants={staggerItem} className="lg:col-span-2">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">Personal Timeline</CardTitle>
                            <CardDescription>
                                Your internship journey at a glance
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="relative space-y-0">
                                {timelineEvents.map((event, idx) => {
                                    const isLast = idx === timelineEvents.length - 1;
                                    return (
                                        <div key={event.id} className="relative flex gap-4 pb-6">
                                            {/* Vertical line */}
                                            {!isLast && (
                                                <div className="absolute left-[15px] top-[32px] h-[calc(100%-16px)] w-px bg-border/60" />
                                            )}
                                            {/* Icon dot */}
                                            <div
                                                className={cn(
                                                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2",
                                                    event.status === "completed" &&
                                                    "border-emerald-500 bg-emerald-500/20",
                                                    event.status === "current" &&
                                                    "border-primary bg-primary/20 shadow-lg shadow-primary/20",
                                                    event.status === "upcoming" &&
                                                    "border-border bg-secondary"
                                                )}
                                            >
                                                {event.status === "completed" ? (
                                                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                                ) : (
                                                    <DynamicIcon
                                                        name={event.icon}
                                                        className={cn(
                                                            "h-4 w-4",
                                                            event.status === "current"
                                                                ? "text-primary"
                                                                : "text-muted-foreground"
                                                        )}
                                                    />
                                                )}
                                            </div>
                                            {/* Content */}
                                            <div className="min-w-0 flex-1 pt-0.5">
                                                <div className="mb-0.5 flex items-center gap-2">
                                                    <h4
                                                        className={cn(
                                                            "text-sm font-semibold",
                                                            event.status === "upcoming"
                                                                ? "text-muted-foreground"
                                                                : "text-foreground"
                                                        )}
                                                    >
                                                        {event.title}
                                                    </h4>
                                                    {event.status === "current" && (
                                                        <Badge className="border-primary/30 bg-primary/10 text-[10px] text-primary">
                                                            In Progress
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-xs text-muted-foreground">
                                                    {event.description}
                                                </p>
                                                <span className="mt-1 block text-[10px] font-medium text-muted-foreground/70">
                                                    {event.date}
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Upload Dropzone */}
                <motion.div variants={staggerItem} className="space-y-6">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">Upload Documents</CardTitle>
                            <CardDescription>
                                Submit required internship files
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="group cursor-pointer rounded-lg border-2 border-dashed border-border/60 bg-secondary/20 p-5 text-center transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 sm:p-8">
                                <Upload className="mx-auto mb-3 h-10 w-10 text-muted-foreground transition-colors group-hover:text-primary" />
                                <p className="text-sm font-medium text-foreground">
                                    Drop files here or click to browse
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    PDF, DOCX, JPG — Max 10MB per file
                                </p>
                            </div>
                            <div className="mt-4 space-y-2">
                                {[
                                    { name: "Weekly_Journal_W8.pdf", status: "uploaded" },
                                    { name: "DTR_January.xlsx", status: "pending" },
                                    { name: "Insurance_Waiver.pdf", status: "late" },
                                ].map((file) => (
                                    <div
                                        key={file.name}
                                        className="flex items-center justify-between rounded-md border border-border/40 bg-secondary/30 px-3 py-2"
                                    >
                                        <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            <span className="text-xs font-medium">{file.name}</span>
                                        </div>
                                        <Badge
                                            className={cn(
                                                "text-[10px]",
                                                file.status === "uploaded" &&
                                                "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
                                                file.status === "pending" &&
                                                "border-amber-500/30 bg-amber-500/10 text-amber-400",
                                                file.status === "late" &&
                                                "border-red-500/30 bg-red-500/10 text-red-400 badge-glow-red"
                                            )}
                                        >
                                            {file.status === "late" && (
                                                <AlertTriangle className="mr-1 h-3 w-3" />
                                            )}
                                            {file.status}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Stats */}
                    <Card className="border-border/40">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Hours Tracker</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center">
                                <span className="text-4xl font-bold text-primary">486</span>
                                <span className="text-lg text-muted-foreground"> / 600</span>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Required OJT hours
                                </p>
                                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-secondary">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-primary to-sky-400 transition-all"
                                        style={{ width: "81%" }}
                                    />
                                </div>
                                <p className="mt-2 text-xs font-medium text-primary">
                                    81% Complete — 114 hours remaining
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Staff Communication Feed */}
            <motion.div variants={staggerItem}>
                <Card className="border-border/40">
                    <CardHeader>
                        <CardTitle className="text-base">
                            Staff Communication Feed
                        </CardTitle>
                        <CardDescription>
                            Direct messaging with your coordinator and supervisor
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[320px] pr-3">
                            <div className="space-y-4">
                                {messages.map((msg) => {
                                    const isYou = msg.sender === "You";
                                    return (
                                        <div
                                            key={msg.id}
                                            className={cn(
                                                "flex gap-3",
                                                isYou && "flex-row-reverse"
                                            )}
                                        >
                                            <div
                                                className={cn(
                                                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                                                    isYou
                                                        ? "bg-primary/20 text-primary"
                                                        : "bg-secondary text-muted-foreground"
                                                )}
                                            >
                                                {msg.avatar}
                                            </div>
                                            <div
                                                className={cn(
                                                    "max-w-[85%] rounded-xl px-4 py-3 sm:max-w-[70%]",
                                                    isYou
                                                        ? "rounded-tr-sm bg-primary/10"
                                                        : "rounded-tl-sm bg-secondary/60"
                                                )}
                                            >
                                                <div className="mb-1 flex items-center gap-2">
                                                    <span className="text-xs font-semibold text-foreground">
                                                        {msg.sender}
                                                    </span>
                                                    <span className="text-[10px] text-muted-foreground">
                                                        {msg.time}
                                                    </span>
                                                </div>
                                                <p className="text-sm leading-relaxed text-muted-foreground">
                                                    {msg.content}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </ScrollArea>
                        <div className="mt-4 flex gap-2">
                            <Input
                                placeholder="Type a message..."
                                className="h-10 border-border/50 bg-secondary/30"
                            />
                            <Button size="icon" className="shrink-0">
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
