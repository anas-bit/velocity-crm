"use client";

import { useState } from "react";
import {
    Search,
    Filter,
    Plus,
    MoreHorizontal,
    Mail,
    Phone,
    Zap,
    ArrowUpDown,
    Trash2,
    X
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { useLeadStore } from "@/lib/store";

export default function LeadsPage() {
    const { leads, addLead, deleteLead } = useLeadStore();
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newLead, setNewLead] = useState({
        name: "",
        company: "",
        email: "",
        status: "Warm",
        source: "Manual Entry"
    });

    const handleAddLead = (e: React.FormEvent) => {
        e.preventDefault();
        addLead({
            ...newLead,
            score: 50, // Default starting score
            lastActive: "Just now",
            status: newLead.status as "Hot" | "Warm" | "Cold" | "Qualified"
        });
        setIsAddDialogOpen(false);
        setNewLead({ name: "", company: "", email: "", status: "Warm", source: "Manual Entry" });
    };

    return (
        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Lead Management</h2>
                    <p className="text-muted-foreground flex items-center gap-2">
                        <Zap className="size-4 text-primary fill-current" />
                        AI-driven scoring is active for {leads.length} leads
                    </p>
                </div>

                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20">
                            <Plus className="size-4" />
                            Ingest Lead
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Ingest New Lead</DialogTitle>
                            <DialogDescription>
                                Add a new prospect to your high-velocity pipeline.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleAddLead} className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">Name</Label>
                                <Input
                                    id="name"
                                    value={newLead.name}
                                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                                    className="col-span-3"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="company" className="text-right">Company</Label>
                                <Input
                                    id="company"
                                    value={newLead.company}
                                    onChange={(e) => setNewLead({ ...newLead, company: e.target.value })}
                                    className="col-span-3"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="email" className="text-right">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={newLead.email}
                                    onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                                    className="col-span-3"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="status" className="text-right">Status</Label>
                                <Select
                                    value={newLead.status}
                                    onValueChange={(val) => setNewLead({ ...newLead, status: val })}
                                >
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Hot">Hot</SelectItem>
                                        <SelectItem value="Warm">Warm</SelectItem>
                                        <SelectItem value="Cold">Cold</SelectItem>
                                        <SelectItem value="Qualified">Qualified</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <DialogFooter className="mt-4">
                                <Button type="submit" className="w-full">Add to Pipeline</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="bg-card/40 border-border/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Capture Rate</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">428/mo</div>
                        <p className="text-xs text-emerald-500 mt-1">+14% vs last month</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/40 border-border/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Avg. Lead Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">78.4</div>
                        <p className="text-xs text-emerald-500 mt-1">High Intent Segment</p>
                    </CardContent>
                </Card>
                <Card className="bg-card/40 border-border/50 sm:col-span-2 lg:col-span-1">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Conversion Goal</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">24%</div>
                        <div className="w-full h-1.5 bg-muted rounded-full mt-3 overflow-hidden">
                            <div className="h-full bg-primary w-[72%] rounded-full shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-card/40 border-border/50 backdrop-blur-sm overflow-hidden">
                <div className="p-4 border-b border-border/50 flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                        <Input placeholder="Search leads, companies..." className="pl-10 bg-background/50 border-border/50" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-2 border-border/50">
                            <Filter className="size-4" />
                            Filters
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 border-border/50">
                            <ArrowUpDown className="size-4" />
                            Sort
                        </Button>
                    </div>
                </div>
                <Table>
                    <TableHeader>
                        <TableRow className="hover:bg-transparent border-border/50">
                            <TableHead className="w-[300px]">Lead Name</TableHead>
                            <TableHead>Company</TableHead>
                            <TableHead>Lead Score</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Activity</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {leads.map((lead) => (
                            <TableRow key={lead.id} className="border-border/50 hover:bg-muted/30 transition-colors group">
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <Avatar className="size-9 border border-primary/20">
                                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${lead.name}`} />
                                            <AvatarFallback>{lead.avatar}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-foreground">{lead.name}</span>
                                            <span className="text-xs text-muted-foreground">{lead.email}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium">{lead.company}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <div className={`text-sm font-bold ${lead.score > 80 ? 'text-emerald-500' : lead.score > 50 ? 'text-amber-500' : 'text-muted-foreground'}`}>
                                            {lead.score}
                                        </div>
                                        <div className="flex-1 max-w-[60px] h-1 bg-muted rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full ${lead.score > 80 ? 'bg-emerald-500' : lead.score > 50 ? 'bg-amber-500' : 'bg-muted-foreground'}`}
                                                style={{ width: `${lead.score}%` }}
                                            />
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge
                                        variant="outline"
                                        className={`
                      px-2 py-0.5 rounded-md font-medium text-[10px] uppercase tracking-wider
                      ${lead.status === 'Hot' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                                                lead.status === 'Qualified' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                                    lead.status === 'Warm' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' :
                                                        'bg-muted text-muted-foreground border-border'}
                    `}
                                    >
                                        {lead.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-sm text-muted-foreground">{lead.lastActive}</TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                        <Button variant="ghost" size="icon" className="size-8"><Mail className="size-4" /></Button>
                                        <Button variant="ghost" size="icon" className="size-8"><Phone className="size-4" /></Button>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="size-8 hover:bg-destructive/10 hover:text-destructive"
                                            onClick={() => deleteLead(lead.id)}
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <div className="p-4 border-t border-border/50 text-center">
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                        View All Lead Database
                    </Button>
                </div>
            </Card>
        </div>
    );
}
