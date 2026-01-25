"use client";

import { useState } from "react";
import {
    Search,
    PenSquare,
    Mail,
    Phone,
    Video,
    MoreVertical,
    Paperclip,
    Send,
    Check,
    CheckCheck
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const conversations = [
    {
        id: 1,
        name: "Eleanor Pena",
        company: "Big Kahuna Burger",
        message: "The proposal looks great! When can we schedule a demo call?",
        time: "10:42 AM",
        unread: 2,
        avatar: "EP",
        online: true,
        type: "email"
    },
    {
        id: 2,
        name: "Arlene McCoy",
        company: "Umbrella Corp",
        message: "Thanks for the update. I'll pass this to our legal team.",
        time: "Yesterday",
        unread: 0,
        avatar: "AM",
        online: false,
        type: "chat"
    },
    {
        id: 3,
        name: "Cody Fisher",
        company: "Massive Dynamic",
        message: "Can you clarify the pricing tier for Enterprise?",
        time: "Yesterday",
        unread: 0,
        avatar: "CF",
        online: true,
        type: "email"
    }
];

const messages = [
    { id: 1, sender: "me", content: "Hi Eleanor, thanks for reaching out!", time: "10:30 AM", status: "read" },
    { id: 2, sender: "me", content: "I've attached the latest slide deck for your review.", time: "10:31 AM", status: "read" },
    { id: 3, sender: "Eleanor Pena", content: "Thanks! I've just reviewed it.", time: "10:40 AM" },
    { id: 4, sender: "Eleanor Pena", content: "The proposal looks great! When can we schedule a demo call?", time: "10:42 AM" },
];

export default function CommunicationPage() {
    const [selectedId, setSelectedId] = useState(1);

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] p-6 gap-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between shrink-0">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground">Communication Hub</h2>
                    <p className="text-muted-foreground">Unified inbox for email, chat, and call logs.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-0">
                {/* Sidebar List */}
                <Card className="col-span-1 lg:col-span-4 flex flex-col h-[400px] lg:h-full border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden">
                    <div className="p-4 space-y-4 shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                                <Input placeholder="Search messages..." className="pl-9 bg-background/50 border-border/50" />
                            </div>
                            <Button size="icon" className="shrink-0 shadow-lg shadow-primary/20">
                                <PenSquare className="size-4" />
                            </Button>
                        </div>

                        <div className="flex gap-2 pb-2">
                            <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">All</Badge>
                            <Badge variant="outline" className="cursor-pointer hover:bg-muted">Unread</Badge>
                            <Badge variant="outline" className="cursor-pointer hover:bg-muted">Mentions</Badge>
                        </div>
                    </div>
                    <Separator />

                    <ScrollArea className="flex-1">
                        <div className="flex flex-col p-2 gap-1">
                            {conversations.map((conv) => (
                                <button
                                    key={conv.id}
                                    onClick={() => setSelectedId(conv.id)}
                                    className={`flex items-start gap-3 p-3 text-left rounded-lg transition-all ${selectedId === conv.id
                                        ? "bg-primary/10 hover:bg-primary/15"
                                        : "hover:bg-muted/50"
                                        }`}
                                >
                                    <div className="relative">
                                        <Avatar className="size-10 border border-border">
                                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conv.name}`} />
                                            <AvatarFallback>{conv.avatar}</AvatarFallback>
                                        </Avatar>
                                        {conv.online && (
                                            <span className="absolute bottom-0 right-0 size-2.5 bg-emerald-500 rounded-full border-2 border-background" />
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className={`text-sm font-semibold truncate ${selectedId === conv.id ? 'text-primary' : 'text-foreground'}`}>
                                                {conv.name}
                                            </span>
                                            <span className="text-[10px] text-muted-foreground whitespace-nowrap">{conv.time}</span>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate font-medium mb-0.5">{conv.company}</p>
                                        <p className="text-xs text-muted-foreground/80 truncate">{conv.message}</p>
                                    </div>
                                    {conv.unread > 0 && (
                                        <div className="flex flex-col items-end justify-center h-full gap-2">
                                            <span className="flex items-center justify-center size-5 rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                                                {conv.unread}
                                            </span>
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </ScrollArea>
                </Card>

                {/* Chat Area */}
                <Card className="col-span-1 lg:col-span-8 flex flex-col h-[600px] lg:h-full border-border/50 bg-card/40 backdrop-blur-sm overflow-hidden">
                    {/* Header */}
                    <div className="p-4 border-b border-border/50 flex items-center justify-between shrink-0 bg-muted/20">
                        <div className="flex items-center gap-3">
                            <Avatar className="size-10 border border-border">
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Eleanor Pena`} />
                                <AvatarFallback>EP</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-sm">Eleanor Pena</span>
                                    <Badge variant="outline" className="text-[10px] h-4 px-1 py-0 border-emerald-500/30 text-emerald-600 bg-emerald-500/5">
                                        Active Deal
                                    </Badge>
                                </div>
                                <span className="text-xs text-muted-foreground">VP of Engineering at Big Kahuna Burger</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <Button variant="ghost" size="icon" className="hover:bg-background"><Phone className="size-4" /></Button>
                            <Button variant="ghost" size="icon" className="hover:bg-background"><Video className="size-4" /></Button>
                            <Separator orientation="vertical" className="h-6 mx-1" />
                            <Button variant="ghost" size="icon" className="hover:bg-background"><MoreVertical className="size-4" /></Button>
                        </div>
                    </div>

                    {/* Messages */}
                    <ScrollArea className="flex-1 p-4">
                        <div className="space-y-4">
                            <div className="flex justify-center">
                                <span className="text-[10px] text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">Today, Oct 25</span>
                            </div>

                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`flex flex-col max-w-[70%] gap-1 ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                                        <div className={`
                                    p-3 rounded-2xl text-sm shadow-sm
                                    ${msg.sender === 'me'
                                                ? 'bg-primary text-primary-foreground rounded-tr-sm'
                                                : 'bg-background border border-border/50 rounded-tl-sm'}
                                `}>
                                            {msg.content}
                                        </div>
                                        <div className="flex items-center gap-1 text-[10px] text-muted-foreground px-1">
                                            <span>{msg.time}</span>
                                            {msg.sender === 'me' && (
                                                msg.status === 'read' ? <CheckCheck className="size-3 text-emerald-500" /> : <Check className="size-3" />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>

                    {/* Composer */}
                    <div className="p-4 border-t border-border/50 bg-background/50 shrink-0">
                        <div className="flex gap-2">
                            <Button variant="outline" size="icon" className="shrink-0 hover:bg-muted">
                                <Paperclip className="size-4" />
                            </Button>
                            <Input placeholder="Type a message..." className="flex-1 bg-background border-border/50 focus:border-primary/50" />
                            <Button className="shrink-0 shadow-lg shadow-primary/20 gap-2">
                                Send <Send className="size-3.5" />
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
