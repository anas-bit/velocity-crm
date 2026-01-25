"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen bg-background text-foreground w-full">
                <AppSidebar />
                <main className="flex-1 overflow-y-auto w-full">
                    <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-md z-10">
                        <div className="flex items-center gap-2">
                            <SidebarTrigger />                        </div>
                        <div className="flex items-center gap-4">
                            {/* Add Profile/Search/Notifications here */}
                        </div>
                    </header>
                    <div className="p-6">{children}</div>
                </main>
            </div>
        </SidebarProvider>
    );
}
