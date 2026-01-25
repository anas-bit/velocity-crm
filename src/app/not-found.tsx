import Link from "next/link";
import { MoveLeft, Ghost } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground text-center p-6">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <Ghost className="size-32 text-primary relative z-10 animate-bounce" />
            </div>

            <h1 className="text-9xl font-black text-primary/10 select-none absolute z-0 pointer-events-none">404</h1>

            <div className="relative z-10 space-y-4">
                <h2 className="text-4xl font-bold tracking-tight">Page Not Found</h2>
                <p className="text-lg text-muted-foreground max-w-[500px]">
                    The page you are looking for has either been moved to a new velocity or doesn't exist in this timeline.
                </p>

                <div className="flex items-center justify-center gap-4 pt-4">
                    <Link href="/">
                        <Button variant="outline" className="gap-2">
                            <MoveLeft className="size-4" />
                            Go Back Home
                        </Button>
                    </Link>
                    <Link href="/dashboard">
                        <Button className="shadow-lg shadow-primary/20">
                            Go to Dashboard
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
