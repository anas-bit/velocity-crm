"use client";

import {
    TrendingUp,
    Users,
    DollarSign,
    Target,
    ArrowUpRight,
    ArrowDownRight,
    Clock,
    Zap,
    CheckCircle2,
    Calendar
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
    {
        title: "Total Revenue",
        value: "$124,592.00",
        description: "+12.5% from last month",
        icon: DollarSign,
        trend: "up",
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
    },
    {
        title: "Active Leads",
        value: "1,284",
        description: "+4% from last week",
        icon: Target,
        trend: "up",
        color: "text-blue-500",
        bg: "bg-blue-500/10",
    },
    {
        title: "Deals Closed",
        value: "42",
        description: "85% target achievement",
        icon: Zap,
        trend: "up",
        color: "text-amber-500",
        bg: "bg-amber-500/10",
    },
    {
        title: "Avg. Deal Velocity",
        value: "14.2 Days",
        description: "-2.1 days from last month",
        icon: Clock,
        trend: "down",
        color: "text-purple-500",
        bg: "bg-purple-500/10",
    },
];

const recentActivity = [
    { user: "Sarah Miller", action: "Closed Won", target: "Enterprise SaaS Deal", value: "$45,000", time: "2h ago", avatar: "S" },
    { user: "Michael Chen", action: "New Lead", target: "TechCore Solutions", value: "$12,000", time: "4h ago", avatar: "M" },
    { user: "Elena Rodriguez", action: "Meeting Booked", target: "Global Logistics Inc", value: "-", time: "5h ago", avatar: "E" },
];

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-8 animate-in fade-in duration-500">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Performance Overview</h2>
                <p className="text-muted-foreground">Welcome back, here's what's happening with your sales pipeline today.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title} className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden relative group">
                        <div className={`absolute top-0 right-0 p-3 opacity-10 group-hover:scale-125 transition-transform duration-300`}>
                            <stat.icon className="size-16" />
                        </div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                            <div className={`p-1.5 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon className="size-4" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                {stat.trend === "up" ? (
                                    <ArrowUpRight className="size-3 text-emerald-500" />
                                ) : (
                                    <ArrowDownRight className="size-3 text-amber-500" />
                                )}
                                <span className={stat.trend === "up" ? "text-emerald-500" : "text-amber-500"}>
                                    {stat.description.split(" ")[0]}
                                </span>
                                {stat.description.split(" ").slice(1).join(" ")}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 border-border/50 bg-card/50">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="space-y-1">
                            <CardTitle>Sales Pipeline Velocity</CardTitle>
                            <CardDescription>Real-time deal movement across stages</CardDescription>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                            <Calendar className="size-4" />
                            Last 30 Days
                        </Button>
                    </CardHeader>
                    <CardContent className="h-[300px] flex items-end gap-3 px-6 pb-6">
                        {/* Mock Chart UI */}
                        {[40, 65, 45, 90, 75, 55, 80, 60, 95, 70, 85, 50].map((height, i) => (
                            <div key={i} className="flex-1 group relative">
                                <div
                                    className="w-full bg-primary/20 rounded-t-md group-hover:bg-primary/40 transition-all duration-300"
                                    style={{ height: `${height}%` }}
                                />
                                <div
                                    className="absolute bottom-0 w-full bg-primary rounded-t-md opacity-0 group-hover:opacity-100 transition-all duration-500"
                                    style={{ height: `${height * 0.7}%` }}
                                />
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card className="col-span-3 border-border/50 bg-card/50">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest updates from your team</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            {recentActivity.map((activity, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary font-bold text-xs ring-1 ring-primary/20">
                                        {activity.avatar}
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            <span className="text-foreground">{activity.user}</span>
                                            <span className="text-muted-foreground font-normal ml-1">{activity.action}</span>
                                        </p>
                                        <p className="text-xs text-muted-foreground">{activity.target}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-semibold text-foreground">{activity.value}</p>
                                        <p className="text-[10px] text-muted-foreground">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Button variant="ghost" className="w-full mt-6 text-xs text-primary hover:bg-primary/5">
                            View All Activity
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
