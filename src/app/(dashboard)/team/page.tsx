"use client";

import {
    Users,
    MoreHorizontal,
    TrendingUp,
    DollarSign,
    Award,
    Mail,
    Phone,
    Plus
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const team = [
    {
        name: "Sarah Miller",
        role: "Senior AE",
        email: "sarah.m@velocity.com",
        avatar: "SM",
        revenue: 450000,
        target: 500000,
        deals: 12,
        status: "Online"
    },
    {
        name: "Michael Chen",
        role: "Account Executive",
        email: "michael.c@velocity.com",
        avatar: "MC",
        revenue: 280000,
        target: 350000,
        deals: 8,
        status: "Online"
    },
    {
        name: "Elena Rodriguez",
        role: "SDR Lead",
        email: "elena.r@velocity.com",
        avatar: "ER",
        revenue: 120000,
        target: 150000,
        deals: 45,
        status: "In Meeting"
    },
    {
        name: "James Wilson",
        role: "Sales Engineer",
        email: "james.w@velocity.com",
        avatar: "JW",
        revenue: 0,
        target: 0,
        deals: 24,
        status: "Offline"
    }
];

export default function TeamPage() {
    return (
        <div className="flex flex-col gap-8 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Team Management</h2>
                    <p className="text-muted-foreground">
                        Track performance and manage access for {team.length} team members.
                    </p>
                </div>
                <Button className="gap-2 shadow-lg shadow-primary/20">
                    <Plus className="size-4" /> Add Member
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {team.map((member) => (
                    <Card key={member.name} className="border-border/50 bg-card/40 backdrop-blur-sm group hover:border-primary/30 transition-all">
                        <div className="absolute top-4 right-4 text-muted-foreground group-hover:text-foreground">
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-background">
                                <MoreHorizontal className="size-4" />
                            </Button>
                        </div>
                        <CardContent className="flex flex-col items-center pt-8 pb-6 gap-4">
                            <div className="relative">
                                <Avatar className="size-20 border-2 border-background ring-2 ring-primary/10">
                                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} />
                                    <AvatarFallback>{member.avatar}</AvatarFallback>
                                </Avatar>
                                <span className={`absolute bottom-0 right-0 size-4 rounded-full border-2 border-background ${member.status === 'Online' ? 'bg-emerald-500' :
                                        member.status === 'In Meeting' ? 'bg-amber-500' : 'bg-muted-foreground'
                                    }`} />
                            </div>

                            <div className="text-center space-y-1">
                                <h3 className="font-bold text-lg">{member.name}</h3>
                                <p className="text-sm text-primary font-medium">{member.role}</p>
                            </div>

                            <div className="flex items-center gap-2 mt-2">
                                <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full bg-primary/10 text-primary hover:bg-primary/20">
                                    <Mail className="size-3.5" />
                                </Button>
                                <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full bg-primary/10 text-primary hover:bg-primary/20">
                                    <Phone className="size-3.5" />
                                </Button>
                            </div>

                            <div className="w-full space-y-4 mt-4 pt-4 border-t border-border/50">
                                {member.target > 0 ? (
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs">
                                            <span className="text-muted-foreground">Revenue Target</span>
                                            <span className="font-medium">{Math.round((member.revenue / member.target) * 100)}%</span>
                                        </div>
                                        <Progress value={(member.revenue / member.target) * 100} className="h-2" />
                                        <div className="flex justify-between text-xs font-medium">
                                            <span>${(member.revenue / 1000).toFixed(0)}k</span>
                                            <span className="text-muted-foreground">of ${(member.target / 1000).toFixed(0)}k</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between text-sm py-2">
                                        <span className="text-muted-foreground flex items-center gap-2">
                                            <Award className="size-4" /> Deals Supported
                                        </span>
                                        <span className="font-bold">{member.deals}</span>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}

                <button className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border hover:border-primary/50 hover:bg-muted/50 transition-all bg-card/20 min-h-[300px]">
                    <div className="flex items-center justify-center size-16 rounded-full bg-muted group-hover:bg-primary/10 text-muted-foreground group-hover:text-primary transition-colors">
                        <Plus className="size-8" />
                    </div>
                    <p className="font-medium text-muted-foreground">Hire New Talent</p>
                </button>
            </div>
        </div>
    );
}
