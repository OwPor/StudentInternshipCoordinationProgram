"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bell } from "lucide-react";

import { staggerContainer, staggerItem } from "./shared";
import { notifications } from "../mockData";

import {
    Card,
    CardContent,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function MessagesView() {
    return (
        <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-6"
        >
            <motion.div variants={staggerItem}>
                <div className="mb-2 flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">
                        Notifications & Messages
                    </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                    Stay updated with announcements, reminders, and direct messages.
                </p>
            </motion.div>

            <motion.div variants={staggerItem}>
                <Card className="border-border/40">
                    <CardContent className="p-0">
                        <ScrollArea className="h-[500px]">
                            <div className="divide-y divide-border/40">
                                {notifications.map((notif) => (
                                    <div
                                        key={notif.id}
                                        className={cn(
                                            "flex gap-4 px-5 py-4 transition-colors hover:bg-secondary/30",
                                            !notif.read && "bg-primary/[0.03]"
                                        )}
                                    >
                                        <div
                                            className={cn(
                                                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                                                !notif.read
                                                    ? "bg-primary/20 text-primary"
                                                    : "bg-secondary text-muted-foreground"
                                            )}
                                        >
                                            {notif.avatar}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="mb-0.5 flex items-center gap-2">
                                                <span className="text-sm font-semibold text-foreground">
                                                    {notif.sender}
                                                </span>
                                                {!notif.read && (
                                                    <span className="h-2 w-2 rounded-full bg-primary" />
                                                )}
                                            </div>
                                            <p className="text-sm leading-relaxed text-muted-foreground">
                                                {notif.message}
                                            </p>
                                            <span className="mt-1 block text-[10px] text-muted-foreground/60">
                                                {notif.time}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
