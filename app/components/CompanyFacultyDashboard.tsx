"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Users,
    FileCheck,
    CheckCircle2,
    AlertTriangle,
} from "lucide-react";

import { staggerContainer, staggerItem } from "./shared";
import { students } from "../mockData";
import type { UserRole } from "../mockData";

import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export default function CompanyFacultyDashboard({ role }: { role: UserRole }) {
    const isCompany = role === "Company";
    return (
        <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-6"
        >
            <motion.div variants={staggerItem} className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {[
                    {
                        title: isCompany ? "Active Interns" : "Assigned Students",
                        count: isCompany ? "14" : "23",
                        icon: Users,
                        color: "text-sky-400",
                        bg: "bg-sky-500/10",
                    },
                    {
                        title: "Pending Evaluations",
                        count: "6",
                        icon: FileCheck,
                        color: "text-amber-400",
                        bg: "bg-amber-500/10",
                    },
                    {
                        title: isCompany ? "Completion Rate" : "Late Reports",
                        count: isCompany ? "87%" : "4",
                        icon: isCompany ? CheckCircle2 : AlertTriangle,
                        color: isCompany ? "text-emerald-400" : "text-red-400",
                        bg: isCompany ? "bg-emerald-500/10" : "bg-red-500/10",
                    },
                ].map((stat) => (
                    <Card key={stat.title} className="border-border/40">
                        <CardContent className="flex items-center gap-4 p-5">
                            <div className={cn("rounded-xl p-3", stat.bg)}>
                                <stat.icon className={cn("h-6 w-6", stat.color)} />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-foreground">
                                    {stat.count}
                                </p>
                                <p className="text-xs text-muted-foreground">{stat.title}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </motion.div>

            <motion.div variants={staggerItem}>
                <Card className="border-border/40">
                    <CardHeader>
                        <CardTitle className="text-base">
                            {isCompany ? "Intern Performance Overview" : "Student Progress Report"}
                        </CardTitle>
                        <CardDescription>
                            {isCompany
                                ? "Track intern performance and attendance"
                                : "Monitor student compliance and document submissions"}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="-mx-6 overflow-x-auto px-6">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-border/40 hover:bg-transparent">
                                        <TableHead className="text-xs">Student</TableHead>
                                        <TableHead className="text-xs">Department</TableHead>
                                        <TableHead className="text-xs">Status</TableHead>
                                        <TableHead className="text-xs">Progress</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {students.slice(0, 5).map((stu) => (
                                        <TableRow key={stu.id} className="border-border/40">
                                            <TableCell className="text-sm font-medium">
                                                {stu.name}
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {stu.department}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    className={cn(
                                                        "text-[10px]",
                                                        stu.documentStatus === "Complete" &&
                                                        "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
                                                        stu.documentStatus === "Pending" &&
                                                        "border-amber-500/30 bg-amber-500/10 text-amber-400",
                                                        stu.documentStatus === "Late" &&
                                                        "border-red-500/30 bg-red-500/10 text-red-400 badge-glow-red"
                                                    )}
                                                >
                                                    {stu.documentStatus === "Late" && (
                                                        <AlertTriangle className="mr-1 h-3 w-3" />
                                                    )}
                                                    {stu.documentStatus}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-secondary">
                                                        <div
                                                            className={cn(
                                                                "h-full rounded-full",
                                                                stu.progress === 100
                                                                    ? "bg-emerald-500"
                                                                    : stu.progress >= 60
                                                                        ? "bg-amber-500"
                                                                        : "bg-red-500"
                                                            )}
                                                            style={{ width: `${stu.progress}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-xs text-muted-foreground">
                                                        {stu.progress}%
                                                    </span>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
