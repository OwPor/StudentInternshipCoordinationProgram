"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import { AlertTriangle } from "lucide-react";

import { staggerContainer, staggerItem, DynamicIcon } from "./shared";
import {
    students,
    approvals,
    departmentChartData,
    bottleneckAlerts,
} from "../mockData";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export default function AdminDashboard() {
    return (
        <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-6"
        >
            {/* Alerts */}
            <motion.div variants={staggerItem}>
                <h2 className="mb-4 text-lg font-semibold text-foreground">
                    Alerts
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {bottleneckAlerts.map((alert) => {
                        const severityStyles = {
                            critical: "border-red-500/30 bg-red-500/5",
                            warning: "border-amber-500/30 bg-amber-500/5",
                            info: "border-sky-500/30 bg-sky-500/5",
                        };
                        const iconColors = {
                            critical: "text-red-400",
                            warning: "text-amber-400",
                            info: "text-sky-400",
                        };
                        const countColors = {
                            critical: "text-red-400",
                            warning: "text-amber-400",
                            info: "text-sky-400",
                        };

                        return (
                            <Card
                                key={alert.id}
                                className={cn(
                                    "border transition-all duration-300 hover:scale-[1.02]",
                                    severityStyles[alert.severity],
                                    alert.severity === "critical" && "badge-glow-red"
                                )}
                            >
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <DynamicIcon
                                            name={alert.icon}
                                            className={cn("h-5 w-5", iconColors[alert.severity])}
                                        />
                                        <span
                                            className={cn(
                                                "text-3xl font-bold",
                                                countColors[alert.severity]
                                            )}
                                        >
                                            {alert.count}
                                        </span>
                                    </div>
                                    <CardTitle className="text-sm font-semibold">
                                        {alert.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-xs text-muted-foreground">
                                        {alert.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </motion.div>

            {/* Chart + Approval Queue */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                {/* Bar Chart — hidden on mobile, Recharts needs a stable container */}
                <motion.div variants={staggerItem} className="hidden md:block lg:col-span-3">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">
                                Document Completion by Department
                            </CardTitle>
                            <CardDescription>
                                Tracking submission status across all departments
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[220px] w-full sm:h-[300px]">
                                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                                    <BarChart data={departmentChartData} barGap={4}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="hsl(217.2 32.6% 17.5%)"
                                        />
                                        <XAxis
                                            dataKey="department"
                                            tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 11 }}
                                            axisLine={{ stroke: "hsl(217.2 32.6% 17.5%)" }}
                                        />
                                        <YAxis
                                            tick={{ fill: "hsl(215 20.2% 65.1%)", fontSize: 11 }}
                                            axisLine={{ stroke: "hsl(217.2 32.6% 17.5%)" }}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "hsl(222.2 84% 4.9%)",
                                                border: "1px solid hsl(217.2 32.6% 17.5%)",
                                                borderRadius: "8px",
                                                color: "hsl(210 40% 98%)",
                                                fontSize: "12px",
                                            }}
                                        />
                                        <Legend
                                            wrapperStyle={{ fontSize: "12px", color: "hsl(215 20.2% 65.1%)" }}
                                        />
                                        <Bar
                                            dataKey="completed"
                                            fill="#3b82f6"
                                            radius={[4, 4, 0, 0]}
                                            name="Completed"
                                        />
                                        <Bar
                                            dataKey="pending"
                                            fill="#f59e0b"
                                            radius={[4, 4, 0, 0]}
                                            name="Pending"
                                        />
                                        <Bar
                                            dataKey="late"
                                            fill="#ef4444"
                                            radius={[4, 4, 0, 0]}
                                            name="Late"
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Approval Queue */}
                <motion.div variants={staggerItem} className="lg:col-span-2">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">Approval Queue</CardTitle>
                            <CardDescription>
                                {approvals.length} requests pending review
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ScrollArea className="h-[300px]">
                                <div className="space-y-3">
                                    {approvals.map((ap) => {
                                        const urgencyColor = {
                                            High: "bg-red-500/10 text-red-400 border-red-500/30",
                                            Medium:
                                                "bg-amber-500/10 text-amber-400 border-amber-500/30",
                                            Low: "bg-sky-500/10 text-sky-400 border-sky-500/30",
                                        };
                                        return (
                                            <div
                                                key={ap.id}
                                                className="rounded-lg border border-border/40 bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
                                            >
                                                <div className="mb-1 flex items-center justify-between">
                                                    <span className="text-sm font-medium text-foreground">
                                                        {ap.studentName}
                                                    </span>
                                                    <Badge
                                                        className={cn(
                                                            "text-[10px]",
                                                            urgencyColor[ap.urgency],
                                                            ap.urgency === "High" && "badge-glow-red"
                                                        )}
                                                    >
                                                        {ap.urgency}
                                                    </Badge>
                                                </div>
                                                <p className="text-xs text-muted-foreground">
                                                    {ap.type}
                                                </p>
                                                <div className="mt-2 flex items-center justify-between">
                                                    <span className="text-[10px] text-muted-foreground">
                                                        {ap.submittedAt}
                                                    </span>
                                                    <div className="flex gap-1">
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="h-7 px-2 text-xs text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300"
                                                        >
                                                            Approve
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="h-7 px-2 text-xs text-red-400 hover:bg-red-500/10 hover:text-red-300"
                                                        >
                                                            Reject
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </ScrollArea>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Student Tracking Table */}
            <motion.div variants={staggerItem}>
                <Card className="border-border/40">
                    <CardHeader>
                        <CardTitle className="text-base">Student Tracking</CardTitle>
                        <CardDescription>
                            Real-time overview of all intern document statuses
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="-mx-6 overflow-x-auto px-6">
                            <Table>
                                <TableHeader>
                                    <TableRow className="border-border/40 hover:bg-transparent">
                                        <TableHead className="text-xs">ID</TableHead>
                                        <TableHead className="text-xs">Student</TableHead>
                                        <TableHead className="text-xs">Department</TableHead>
                                        <TableHead className="text-xs">Company</TableHead>
                                        <TableHead className="text-xs">Status</TableHead>
                                        <TableHead className="text-xs">Progress</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {students.map((stu) => (
                                        <TableRow
                                            key={stu.id}
                                            className="border-border/40 transition-colors"
                                        >
                                            <TableCell className="font-mono text-xs text-muted-foreground">
                                                {stu.id}
                                            </TableCell>
                                            <TableCell className="text-sm font-medium">
                                                {stu.name}
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {stu.department}
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {stu.company}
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
                                                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-secondary">
                                                        <div
                                                            className={cn(
                                                                "h-full rounded-full transition-all",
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
