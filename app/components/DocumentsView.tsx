"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BookOpen, Search, Download, ExternalLink } from "lucide-react";

import { staggerContainer, staggerItem } from "./shared";
import { handbooks } from "../mockData";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

function HandbookCard({ handbook }: { handbook: (typeof handbooks)[number] }) {
    return (
        <Card className="border-border/40 transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
            <CardContent className="p-5">
                <div className="mb-3 flex items-start justify-between">
                    <div className="flex items-center gap-2">
                        <div className="rounded-lg bg-primary/10 p-2">
                            <BookOpen className="h-4 w-4 text-primary" />
                        </div>
                        <Badge
                            variant="outline"
                            className="border-border/50 text-[10px] text-muted-foreground"
                        >
                            {handbook.category}
                        </Badge>
                    </div>
                    <Badge
                        variant="outline"
                        className="border-border/50 text-[10px] text-muted-foreground"
                    >
                        {handbook.version}
                    </Badge>
                </div>
                <h3 className="mb-1 text-sm font-semibold text-foreground">
                    {handbook.title}
                </h3>
                <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
                    {handbook.description}
                </p>
                <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">
                        {handbook.pages} pages · Updated {handbook.lastUpdated}
                    </span>
                    <div className="flex gap-1">
                        <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 gap-1 px-2 text-xs"
                        >
                            <Download className="h-3 w-3" />
                            PDF
                        </Button>
                        <Button
                            size="sm"
                            variant="ghost"
                            className="h-7 gap-1 px-2 text-xs"
                        >
                            <ExternalLink className="h-3 w-3" />
                            View
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function DocumentsView() {
    const [search, setSearch] = useState("");

    const filtered = useMemo(
        () =>
            handbooks.filter(
                (h) =>
                    h.title.toLowerCase().includes(search.toLowerCase()) ||
                    h.category.toLowerCase().includes(search.toLowerCase()) ||
                    h.description.toLowerCase().includes(search.toLowerCase())
            ),
        [search]
    );

    const categories = [...new Set(handbooks.map((h) => h.category))];

    return (
        <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-6"
        >
            <motion.div variants={staggerItem}>
                <div className="mb-2 flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold text-foreground">
                        Source of Truth Library
                    </h2>
                </div>
                <p className="text-sm text-muted-foreground">
                    Official handbooks and guidelines — the single authoritative source to
                    eliminate conflicting instructions.
                </p>
            </motion.div>

            <motion.div variants={staggerItem}>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search handbooks, categories, or descriptions..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-11 border-border/50 bg-secondary/30 pl-10"
                    />
                </div>
            </motion.div>

            <motion.div variants={staggerItem}>
                <Tabs defaultValue="All">
                    <TabsList className="flex-wrap bg-secondary/50">
                        <TabsTrigger value="All">All</TabsTrigger>
                        {categories.map((cat) => (
                            <TabsTrigger key={cat} value={cat}>
                                {cat}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value="All" className="mt-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {filtered.map((hb) => (
                                <HandbookCard key={hb.id} handbook={hb} />
                            ))}
                        </div>
                        {filtered.length === 0 && (
                            <div className="py-12 text-center">
                                <Search className="mx-auto mb-3 h-10 w-10 text-muted-foreground/40" />
                                <p className="text-sm text-muted-foreground">
                                    No handbooks match your search.
                                </p>
                            </div>
                        )}
                    </TabsContent>

                    {categories.map((cat) => (
                        <TabsContent key={cat} value={cat} className="mt-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {filtered
                                    .filter((hb) => hb.category === cat)
                                    .map((hb) => (
                                        <HandbookCard key={hb.id} handbook={hb} />
                                    ))}
                            </div>
                        </TabsContent>
                    ))}
                </Tabs>
            </motion.div>
        </motion.div>
    );
}
