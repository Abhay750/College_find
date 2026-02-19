import { GraduationCap } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="container px-4 md:px-6 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 font-bold text-lg">
                            <GraduationCap className="h-5 w-5 text-primary" />
                            <span>CollegeMatch AI</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Helping students find their dream college with AI-powered recommendations.
                        </p>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Platform</h3>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                            <li><a href="/search" className="hover:underline">Search Colleges</a></li>
                            <li><a href="/compare" className="hover:underline">Compare</a></li>
                            <li><a href="/about" className="hover:underline">About Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Resources</h3>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:underline">Counseling Tips</a></li>
                            <li><a href="#" className="hover:underline">Exam Cutoffs</a></li>
                            <li><a href="#" className="hover:underline">Placement Reports</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">Legal</h3>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                            <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                            <li><a href="#" className="hover:underline">Terms of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} CollegeMatch AI. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
