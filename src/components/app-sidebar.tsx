"use client";

import {
    BarChart3,
    Users,
    Target,
    Settings,
    LogOut,
    LayoutDashboard,
    MessageSquare,
    Zap,
    Briefcase,
    Users2
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarGroup,
    SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Target, label: "Lead Management", href: "/leads" },
    { icon: Briefcase, label: "Sales & Deals", href: "/sales" },
    { icon: Users2, label: "Contacts & Accounts", href: "/contacts" },
    { icon: MessageSquare, label: "Communication", href: "/communication" },
    { icon: Users, label: "Team Management", href: "/team" },
    { icon: BarChart3, label: "Analytics", href: "/analytics" },
];

export function AppSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = () => {
        // In a real app, you would clear cookies/sessions here
        router.push("/login");
    };

    return (
        <Sidebar className="border-r border-border/50 bg-sidebar/50 backdrop-blur-xl">
            <SidebarHeader className="h-20 flex items-center px-6 border-b border-border/50">
                <div className="flex items-center gap-3 px-1">
                    <div className="flex aspect-square size-10 items-center justify-center rounded-xl bg-white shadow-lg overflow-hidden border border-border/50">
                        <img
                            src="/brand/stratenext-icon.png"
                            alt="StrateNext"
                            className="size-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col gap-0.5 leading-none">
                        <span className="text-lg font-bold tracking-tight text-white">Velocity</span>
                        <span className="text-[10px] font-medium text-white/50 tracking-widest uppercase">By StrateNext</span>
                    </div>
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel className="px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
                        Main Menu
                    </SidebarGroupLabel>
                    <SidebarMenu className="px-4 py-2">
                        {menuItems.map((item) => (
                            <SidebarMenuItem key={item.label}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={pathname === item.href}
                                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all hover:bg-white/10 hover:text-white data-[active=true]:bg-primary data-[active=true]:text-primary-foreground group"
                                >
                                    <Link href={item.href}>
                                        <item.icon className="size-5" />
                                        <span className="font-medium">{item.label}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        ))}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-4 border-t border-border/50">
                <div className="flex items-center gap-3 px-2 py-3 rounded-2xl bg-muted/30 border border-border/50">
                    <Avatar className="size-9 border border-primary/20">
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold truncate text-white">John Doe</span>
                        <span className="text-xs text-white/70 truncate">Sales Director</span>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="ml-auto p-1.5 rounded-lg hover:bg-destructive/10 hover:text-destructive text-white/50 transition-colors"
                    >
                        <LogOut className="size-4" />
                    </button>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
