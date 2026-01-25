"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Zap, ShieldCheck, Fingerprint, Mail, Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [email, setEmail] = useState("admin@velocity.com");
    const [password, setPassword] = useState("demo123");

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setIsLoading(true);
        // Simulate login
        setTimeout(() => {
            setIsLoading(false);
            router.push("/dashboard");
        }, 1500);
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] size-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] size-[500px] bg-accent/20 rounded-full blur-[120px] animate-pulse" />

            <div className="relative z-10 w-full max-w-md p-6">
                <div className="flex flex-col items-center gap-6 mb-8 text-center">
                    <div className="flex aspect-square size-14 items-center justify-center rounded-2xl bg-primary shadow-[0_0_20px_rgba(var(--primary),0.5)]">
                        <Zap className="size-8 text-primary-foreground fill-current" />
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black tracking-tight text-foreground">Velocity CRM</h1>
                        <Badge variant="secondary" className="px-3 py-0.5 text-[10px] uppercase tracking-widest font-bold bg-primary/10 text-primary border-primary/20">
                            Enterprise Access
                        </Badge>
                    </div>
                </div>

                <Card className="border-border/50 bg-card/40 backdrop-blur-2xl shadow-2xl">
                    <CardHeader className="space-y-1 text-center">
                        <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
                        <CardDescription className="text-muted-foreground">
                            Securely access your sales ecosystem
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-6 p-4 rounded-lg bg-primary/10 border border-primary/20 text-sm">
                            <p className="font-semibold text-primary mb-1">Demo Credentials:</p>
                            <div className="grid grid-cols-[60px_1fr] gap-x-2 text-muted-foreground">
                                <span>Email:</span> <span className="text-foreground select-all">admin@velocity.com</span>
                                <span>Pass:</span> <span className="text-foreground select-all">demo123</span>
                            </div>
                        </div>
                        <form onSubmit={onSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                                    <Input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="name@company.com"
                                        className="pl-10 h-12 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 size-4 text-muted-foreground" />
                                    <Input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="pl-10 h-12 bg-background/50 border-border/50 focus:border-primary/50 transition-all"
                                        required
                                    />
                                </div>
                            </div>
                            <Button
                                type="submit"
                                className="w-full h-12 text-lg font-semibold bg-primary hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 group"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center gap-2">
                                        <div className="size-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin" />
                                        Authenticating...
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        Launch Pipeline
                                        <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                )}
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <div className="relative w-full text-center">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-border/50"></span>
                            </div>
                            <span className="relative bg-transparent px-2 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">
                                Or Continue With
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 w-full">
                            <Button variant="outline" className="h-11 border-border/50 hover:bg-white/5 transition-all gap-2 font-medium">
                                <ShieldCheck className="size-4" />
                                SSO
                            </Button>
                            <Button variant="outline" className="h-11 border-border/50 hover:bg-white/5 transition-all gap-2 font-medium">
                                <Fingerprint className="size-4" />
                                Biometrics
                            </Button>
                        </div>
                    </CardFooter>
                </Card>

                <p className="mt-8 text-center text-xs text-muted-foreground">
                    Protected by Enterprise-grade AES-256 Encryption.
                    <br />
                    By signing in, you agree to the <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>.
                </p>
            </div>
        </div>
    );
}
