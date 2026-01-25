"use client";

import React, { useState } from "react";
import { useContactStore, Contact } from "@/lib/store";
import {
    Search,
    Filter,
    Plus,
    Building2,
    MapPin,
    CalendarDays,
    Linkedin,
    Mail,
    Phone,
    MoreHorizontal,
    Trash2
} from "lucide-react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

export default function ContactsPage() {
    const { contacts, addContact, deleteContact } = useContactStore();
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newContact, setNewContact] = useState<Omit<Contact, "id" | "avatar" | "lastContact">>({
        name: "",
        role: "",
        company: "",
        email: "",
        phone: "",
        location: "",
        status: "Active"
    });

    const handleAddContact = (e: React.FormEvent) => {
        e.preventDefault();
        addContact(newContact);
        setIsAddDialogOpen(false);
        setNewContact({ name: "", role: "", company: "", email: "", phone: "", location: "", status: "Active" });
    };

    return (
        <div className="flex flex-col gap-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Contacts</h2>
                    <p className="text-muted-foreground text-sm">
                        Manage your relationships and track interactions across {contacts?.length || 0} active contacts.
                    </p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Button variant="outline" className="hidden sm:flex">Import CSV</Button>

                    <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                        <DialogTrigger asChild>
                            <Button className="w-full sm:w-auto gap-2 shadow-lg shadow-primary/20 bg-primary">
                                <Plus className="size-4" /> Add Contact
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Add New Contact</DialogTitle>
                                <DialogDescription>
                                    Create a new contact record in your database.
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={handleAddContact} className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">Name</Label>
                                    <Input
                                        id="name"
                                        value={newContact.name}
                                        onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="role" className="text-right">Role</Label>
                                    <Input
                                        id="role"
                                        value={newContact.role}
                                        onChange={(e) => setNewContact({ ...newContact, role: e.target.value })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="company" className="text-right">Company</Label>
                                    <Input
                                        id="company"
                                        value={newContact.company}
                                        onChange={(e) => setNewContact({ ...newContact, company: e.target.value })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="email" className="text-right">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={newContact.email}
                                        onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                                        className="col-span-3"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="location" className="text-right">Location</Label>
                                    <Input
                                        id="location"
                                        value={newContact.location}
                                        onChange={(e) => setNewContact({ ...newContact, location: e.target.value })}
                                        className="col-span-3"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="status" className="text-right">Status</Label>
                                    <Select
                                        value={newContact.status}
                                        onValueChange={(val) => setNewContact({ ...newContact, status: val as Contact["status"] })}
                                    >
                                        <SelectTrigger className="col-span-3">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Active">Active</SelectItem>
                                            <SelectItem value="Inactive">Inactive</SelectItem>
                                            <SelectItem value="Churned">Churned</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <DialogFooter>
                                    <Button type="submit" className="w-full">Create Contact</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <Card className="border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden">
                <div className="p-4 border-b border-border/50 flex flex-wrap gap-4 items-center justify-between">
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                        <Input placeholder="Filter by name, company, or role..." className="pl-10 bg-background/50 border-border/50" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm" className="gap-2 border-border/50">
                            <Filter className="size-4" />
                            Segment
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 border-border/50 hidden sm:flex">
                            <CalendarDays className="size-4" />
                            View History
                        </Button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="hover:bg-transparent border-border/50 bg-muted/20">
                                <TableHead className="min-w-[200px]">Name & Role</TableHead>
                                <TableHead>Company</TableHead>
                                <TableHead className="hidden lg:table-cell">Location</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Last Contact</TableHead>
                                <TableHead className="text-right">Quick Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {contacts?.map((contact) => (
                                <TableRow key={contact.id} className="border-border/50 hover:bg-muted/30 group">
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="size-10 border border-primary/10">
                                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${contact.name}`} />
                                                <AvatarFallback>{contact.avatar}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-foreground text-sm">{contact.name}</span>
                                                <span className="text-xs text-muted-foreground">{contact.role}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2 text-sm text-foreground/80">
                                            <Building2 className="size-3.5 text-muted-foreground" />
                                            <span className="truncate max-w-[120px]">{contact.company}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden lg:table-cell">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <MapPin className="size-3.5" />
                                            {contact.location}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={`
                                            text-[10px] uppercase font-bold
                                            ${contact.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-200' :
                                                contact.status === 'Inactive' ? 'bg-amber-500/10 text-amber-600 border-amber-200' :
                                                    'bg-red-500/10 text-red-600 border-red-200'}
                                        `}>
                                            {contact.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground whitespace-nowrap">{contact.lastContact}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" size="icon" className="size-8 hover:text-primary"><Mail className="size-4" /></Button>
                                            <Button variant="ghost" size="icon" className="size-8 hover:text-[#0077b5] hidden lg:flex"><Linkedin className="size-4" /></Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="size-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => deleteContact(contact.id)}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <div className="p-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
                    <span>Showing {contacts?.length || 0} active contacts</span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm">Next</Button>
                    </div>
                </div>
            </Card>
        </div>
    );
}
