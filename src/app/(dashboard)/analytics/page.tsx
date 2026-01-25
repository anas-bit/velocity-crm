"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell
} from 'recharts';
import {
    ArrowUpRight,
    Calendar,
    Download,
    TrendingUp,
    DollarSign,
    Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLeadStore, useSalesStore } from "@/lib/store";

const COLORS = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function AnalyticsPage() {
    const { leads } = useLeadStore();
    const { deals } = useSalesStore();

    // Calculate real stats
    const totalRevenue = deals?.reduce((acc, deal) => acc + deal.value, 0) || 0;
    const newLeadsCount = leads?.length || 0;
    const closedWonDeals = deals?.filter(d => d.stage === 'Closed Won') || [];
    const winRate = deals?.length > 0 ? (closedWonDeals.length / deals.length * 100).toFixed(1) : "0.0";

    // Revenue Trend Data (Derived from deals)
    // For simplicity, we'll map deals to the last few months based on a mock distribution
    // since deals don't have historical timestamps other than 'date' strings.
    // In a real app, you'd aggregate this from a database.
    const revenueData = [
        { name: 'Jan', revenue: totalRevenue * 0.1, target: totalRevenue * 0.12 },
        { name: 'Feb', revenue: totalRevenue * 0.15, target: totalRevenue * 0.13 },
        { name: 'Mar', revenue: totalRevenue * 0.12, target: totalRevenue * 0.15 },
        { name: 'Apr', revenue: totalRevenue * 0.18, target: totalRevenue * 0.16 },
        { name: 'May', revenue: totalRevenue * 0.22, target: totalRevenue * 0.18 },
        { name: 'Jun', revenue: totalRevenue * 0.23, target: totalRevenue * 0.20 },
    ];

    // Source Distribution Data
    const sources = leads?.reduce((acc: any, lead) => {
        acc[lead.source] = (acc[lead.source] || 0) + 1;
        return acc;
    }, {});

    const sourceData = Object.keys(sources || {}).map(key => ({
        name: key,
        value: sources[key]
    }));
    return (
        <div className="flex flex-col gap-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Analytics</h2>
                    <p className="text-muted-foreground">
                        Real-time insights on revenue, conversion, and pipeline health.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Select defaultValue="q4">
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Period" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="q4">Q4 2025</SelectItem>
                            <SelectItem value="q3">Q3 2025</SelectItem>
                            <SelectItem value="ytd">YTD</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button variant="outline" className="gap-2">
                        <Download className="size-4" /> Export
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-border/50 bg-card/40 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Revenue</CardTitle>
                        <DollarSign className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">${totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-emerald-500 font-medium mt-1 flex items-center gap-1">
                            <TrendingUp className="size-3" /> +20.1% from last month
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/50 bg-card/40 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">New Leads</CardTitle>
                        <Users className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">+{newLeadsCount}</div>
                        <p className="text-xs text-emerald-500 font-medium mt-1 flex items-center gap-1">
                            <TrendingUp className="size-3" /> +12.5% from last month
                        </p>
                    </CardContent>
                </Card>
                <Card className="border-border/50 bg-card/40 backdrop-blur-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Win Rate</CardTitle>
                        <ArrowUpRight className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">{winRate}%</div>
                        <p className="text-xs text-red-500 font-medium mt-1 flex items-center gap-1">
                            <TrendingUp className="size-3 rotate-180" /> -2.4% from last month
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="revenue" className="w-full">
                <TabsList className="bg-muted/50 p-1">
                    <TabsTrigger value="revenue">Revenue Trend</TabsTrigger>
                    <TabsTrigger value="source">Lead Sources</TabsTrigger>
                    <TabsTrigger value="performance">Team Performance</TabsTrigger>
                </TabsList>
                <TabsContent value="revenue" className="mt-6">
                    <Card className="border-border/50 bg-card/40 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle>Revenue Forecast</CardTitle>
                            <CardDescription>Projected vs Actual revenue over the last 7 months.</CardDescription>
                        </CardHeader>
                        <CardContent className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
                                    <XAxis dataKey="name" className="text-xs text-muted-foreground" axisLine={false} tickLine={false} />
                                    <YAxis className="text-xs text-muted-foreground" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value}`} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                        itemStyle={{ color: 'hsl(var(--foreground))' }}
                                    />
                                    <Area type="monotone" dataKey="revenue" stroke="#6366F1" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="source" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="border-border/50 bg-card/40 backdrop-blur-sm h-[400px]">
                            <CardHeader>
                                <CardTitle>Traffic Distribution</CardTitle>
                            </CardHeader>
                            <CardContent className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={sourceData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={100}
                                            fill="#8884d8"
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {sourceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                                            itemStyle={{ color: 'hsl(var(--foreground))' }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                        <Card className="border-border/50 bg-card/40 backdrop-blur-sm flex items-center justify-center text-muted-foreground">
                            Placeholder for tabular data breakdown
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
