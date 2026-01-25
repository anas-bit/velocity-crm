"use client";

import React, { useState } from "react";
import {
    MoreHorizontal,
    Plus,
    Search,
    Filter,
    ArrowRight,
    DollarSign,
    Calendar,
    User2,
    Trash2
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { useSalesStore, Deal } from "@/lib/store";

const stages = ["Qualification", "Discovery", "Proposal", "Negotiation", "Closed Won"] as const;

export default function SalesPage() {
    const { deals, deleteDeal, addDeal, updateDealStage } = useSalesStore();
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [draggedDealId, setDraggedDealId] = useState<string | null>(null);
    const [newDeal, setNewDeal] = useState<Omit<Deal, "id" | "avatar" | "date">>({
        title: "",
        company: "",
        value: 0,
        owner: "John Doe",
        stage: "Qualification"
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumSignificantDigits: 3 }).format(amount);
    };

    const handleAddDeal = (e: React.FormEvent) => {
        e.preventDefault();
        addDeal(newDeal);
        setIsAddDialogOpen(false);
        setNewDeal({ title: "", company: "", value: 0, owner: "John Doe", stage: "Qualification" });
    };

    const onDragStart = (e: React.DragEvent, id: string) => {
        setDraggedDealId(id);
        e.dataTransfer.setData("dealId", id);
        e.dataTransfer.effectAllowed = "move";
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
    };

    const onDrop = (e: React.DragEvent, stage: Deal["stage"]) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("dealId");
        if (id) {
            updateDealStage(id, stage);
        }
        setDraggedDealId(null);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] gap-4 p-4 sm:p-6 animate-in fade-in duration-500 overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">Sales Pipeline</h1>
                    <p className="text-muted-foreground text-sm">Manage your deals and track velocity.</p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-2 top-2.5 size-4 text-muted-foreground" />
                        <Input placeholder="Search deals..." className="pl-8 bg-background/50" />
                    </div>

                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="gap-2 shadow-lg shadow-primary/20 bg-primary">
                                <Plus className="size-4" /> <span className="hidden sm:inline">New Deal</span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Create New Deal</DialogTitle>
                                <DialogDescription>
                                    Add a new opportunity to your sales pipeline.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleAddDeal} className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="title" className="text-right">Title</Label>
                                    <Input
                                        id="title"
                                        value={newDeal.title}
                                        onChange={(e) => setNewDeal({ ...newDeal, title: e.target.value })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="company" className="text-right">Company</Label>
                                    <Input
                                        id="company"
                                        value={newDeal.company}
                                        onChange={(e) => setNewDeal({ ...newDeal, company: e.target.value })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="value" className="text-right">Value ($)</Label>
                                    <Input
                                        id="value"
                                        type="number"
                                        value={newDeal.value}
                                        onChange={(e) => setNewDeal({ ...newDeal, value: Number(e.target.value) })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="stage" className="text-right">Stage</Label>
                                    <Select
                                        value={newDeal.stage}
                                        onValueChange={(val) => setNewDeal({ ...newDeal, stage: val as Deal["stage"] })}
                                    >
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Select stage" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {stages.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <DialogFooter>
                                    <Button type="submit" className="w-full">Create Deal</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="flex-1 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
                <div className="flex h-full gap-4 min-w-[max-content]">
                    {stages.map((stage) => {
                        const stageDeals = deals?.filter((d) => d.stage === stage) || [];
                        const stageValue = stageDeals.reduce((acc, curr) => acc + curr.value, 0);

                        return (
                            <div
                                key={stage}
                                className="flex flex-col w-72 sm:w-80 shrink-0 gap-3"
                                onDragOver={onDragOver}
                                onDrop={(e) => onDrop(e, stage)}
                            >
                                <div className="flex items-center justify-between px-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">{stage}</span>
                                        <Badge variant="secondary" className="px-1.5 py-0 h-5 text-[10px] font-bold">{stageDeals.length}</Badge>
                                    </div>
                                    <span className="text-xs font-medium text-muted-foreground">{formatCurrency(stageValue)}</span>
                                </div>

                                <ScrollArea className="flex-1 rounded-xl bg-muted/30 border border-border/50 p-2">
                                    <div className="flex flex-col gap-3 p-1">
                                        {stageDeals.map((deal) => (
                                            <Card
                                                key={deal.id}
                                                draggable
                                                onDragStart={(e) => onDragStart(e, deal.id)}
                                                className={`cursor-grab active:cursor-grabbing hover:shadow-md transition-all border-border/60 hover:border-primary/50 group bg-card ${draggedDealId === deal.id ? 'opacity-50' : ''}`}
                                            >
                                                <CardContent className="p-3 space-y-3">
                                                    <div className="flex justify-between items-start text-card-foreground">
                                                        <Badge variant="outline" className="bg-background text-[10px] px-1.5 py-0 h-5 border-border/80 text-muted-foreground group-hover:text-primary group-hover:border-primary/30 transition-colors">
                                                            {deal.company}
                                                        </Badge>
                                                        <div className="flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                                            <Button
                                                                variant="ghost"
                                                                size="icon"
                                                                className="h-6 w-6 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                                                onClick={() => deleteDeal(deal.id)}
                                                            >
                                                                <Trash2 className="size-3" />
                                                            </Button>
                                                            <Button variant="ghost" size="icon" className="h-6 w-6">
                                                                <MoreHorizontal className="size-3" />
                                                            </Button>
                                                        </div>
                                                    </div>

                                                    <div className="space-y-1">
                                                        <h4 className="font-semibold text-sm line-clamp-2 leading-tight text-foreground">{deal.title}</h4>
                                                        <div className="flex items-center gap-1.5 text-muted-foreground">
                                                            <DollarSign className="size-3" />
                                                            <span className="text-xs font-medium text-foreground">{formatCurrency(deal.value)}</span>
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-between pt-1">
                                                        <div className="flex items-center gap-1.5 text-muted-foreground text-[10px]">
                                                            <Calendar className="size-3" />
                                                            <span>{deal.date}</span>
                                                        </div>
                                                        <div className="flex items-center gap-1.5">
                                                            <span className="text-[10px] text-muted-foreground">{deal.owner}</span>
                                                            <Avatar className="size-6 border border-background">
                                                                <AvatarFallback className="text-[9px] bg-primary/10 text-primary">{deal.avatar}</AvatarFallback>
                                                            </Avatar>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        ))}
                                        {stage === "Qualification" && (
                                            <Button
                                                variant="ghost"
                                                onClick={() => setIsAddDialogOpen(true)}
                                                className="w-full text-muted-foreground hover:text-primary border border-transparent hover:border-dashed hover:border-primary/30 h-9 text-xs"
                                            >
                                                <Plus className="size-3 mr-2" /> Add Deal
                                            </Button>
                                        )}
                                    </div>
                                </ScrollArea>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
