"use client";

import Link from "next/link";
import { Zap, Shield, Rocket, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground animation-in fade-in duration-500">
            {/* Header */}
            <header className="flex h-20 items-center justify-between px-6 border-b border-border/50 sticky top-0 bg-background/80 backdrop-blur-md z-50">
                <div className="flex items-center gap-4">
                    <img
                        src="/brand/stratenext-logo.png"
                        alt="StrateNext Logo"
                        className="h-10 w-auto"
                    />
                    <div className="h-6 w-px bg-border/50 hidden sm:block" />
                    <span className="text-xl font-bold tracking-tight hidden sm:block">Velocity CRM</span>
                </div>
                <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
                    <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
                    <Link href="#about" className="hover:text-primary transition-colors">About StrateNext</Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link href="/login">
                        <Button variant="ghost">Sign In</Button>
                    </Link>
                    <Link href="/login">
                        <Button className="shadow-lg shadow-primary/20">
                            View Demo <ArrowRight className="ml-2 size-4" />
                        </Button>
                    </Link>
                </div>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden py-24 lg:py-32">
                    <div className="absolute top-[-10%] left-[-10%] size-[500px] bg-primary/10 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] size-[500px] bg-accent/10 rounded-full blur-[120px]" />

                    <div className="container px-4 md:px-6 relative z-10 text-center">
                        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <span className="flex size-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                            A Product of StrateNext
                        </div>

                        <h1 className="text-4xl lg:text-7xl font-black tracking-tight text-foreground mb-6 max-w-4xl mx-auto leading-tight animate-in fade-in slide-in-from-bottom-8 duration-700">
                            Accelerate Your Sales <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                                At Light Speed
                            </span>
                        </h1>

                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-in fade-in slide-in-from-bottom-12 duration-700">
                            The only CRM built for high-velocity teams. Zero latency, AI-driven insights, and enterprise-grade security by StrateNext.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-700">
                            <Link href="/login">
                                <Button size="lg" className="h-14 px-8 text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                                    Start Free Trial <Rocket className="ml-2 size-5" />
                                </Button>
                            </Link>
                            <a href="https://stratenext.com/" target="_blank" rel="noopener noreferrer">
                                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-primary/20 hover:bg-primary/5">
                                    About StrateNext
                                </Button>
                            </a>
                        </div>

                        {/* High-Fidelity Dashboard Preview */}
                        <div className="mt-20 relative mx-auto max-w-6xl rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-2xl overflow-hidden animate-in fade-in zoom-in-50 duration-1000 delay-200">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-transparent pointer-events-none" />
                            <img
                                src="/brand/dashboard-preview.png"
                                alt="Velocity CRM Dashboard Preview"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* Feature Grid */}
                <section id="features" className="py-24 bg-muted/30 border-y border-border/50 relative">
                    <div className="container px-4 md:px-6">
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: Rocket,
                                    title: "Innovate.",
                                    desc: "Cutting-edge technology stack built for the modern web and high-scale operations."
                                },
                                {
                                    icon: Zap,
                                    title: "Accelerate.",
                                    desc: "Proprietary velocity engines that cut down deal friction and speed up your pipeline."
                                },
                                {
                                    icon: BarChart3,
                                    title: "Ascend.",
                                    desc: "Advanced predictive analytics that help your team reach peak performance."
                                }
                            ].map((feature, i) => (
                                <div key={i} className="p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors group">
                                    <div className="size-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <feature.icon className="size-6" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                    <p className="text-muted-foreground">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-16 border-t border-border/50 bg-muted/20">
                <div className="container px-4 flex flex-col items-center gap-6">
                    <img
                        src="/brand/stratenext-logo.png"
                        alt="StrateNext Logo"
                        className="h-8 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
                        onClick={() => window.open('https://stratenext.com/', '_blank')}
                    />
                    <div className="text-center text-muted-foreground space-y-2">
                        <p className="text-sm font-medium">© 2026 Velocity CRM by StrateNext. All rights reserved.</p>
                        <p className="text-xs">Innovate. Accelerate. Ascend.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
