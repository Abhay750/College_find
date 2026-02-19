import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <span>CollegeMatch AI</span>
                </Link>
                <div className="hidden md:flex gap-6 text-sm font-medium">
                    <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Home
                    </Link>
                    <Link href="/search" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Find Colleges
                    </Link>
                    <Link href="/compare" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        Compare
                    </Link>
                    <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">
                        About
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/search">
                        <Button size="sm">Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
