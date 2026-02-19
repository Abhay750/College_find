import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check, Target, Users, Zap } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-secondary/20">
            {/* Header */}
            <section className="py-20 text-center px-4">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">About CollegeMatch AI</h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                    We are on a mission to democratize college counseling. No expensive agents, no bias—just pure data guiding you to your best future.
                </p>
            </section>

            <div className="container px-4 md:px-6 pb-20 max-w-5xl mx-auto space-y-20">

                {/* Mission Section */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                            <Target className="h-4 w-4" /> Our Mission
                        </div>
                        <h2 className="text-3xl font-bold">Bridging the Gap Between Merit and Opportunity.</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Every year, thousands of students miss out on great colleges simply because they didn't know they were eligible. The counseling process is complex, with fluctuating cutoffs and hidden rank lists.
                        </p>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            CollegeMatch AI solves this by aggregating data from top engineering exams (JEE, CET, BITSAT) and using intelligent algorithms to predict your admission chances with high accuracy.
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 h-80 flex items-center justify-center transform rotate-3 hover:rotate-0 transition-all duration-500">
                        <div className="text-center space-y-2">
                            <Users className="h-16 w-16 text-primary mx-auto opacity-80" />
                            <div className="text-2xl font-bold text-foreground">For Students, By Engineers</div>
                        </div>
                    </div>
                </section>

                {/* Methodology Section */}
                <section className="bg-card rounded-3xl p-8 md:p-12 shadow-sm border">
                    <h2 className="text-3xl font-bold mb-8 text-center">Our Methodology</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
                            <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center font-bold text-xl">
                                🦄
                            </div>
                            <h3 className="text-xl font-bold">Dream Colleges</h3>
                            <p className="text-muted-foreground">
                                Colleges where your rank is slightly outside the cutoff. These are ambitious but worth applying to for spot rounds or luck.
                            </p>
                        </div>
                        <div className="space-y-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">
                                🎯
                            </div>
                            <h3 className="text-xl font-bold">Match Colleges</h3>
                            <p className="text-muted-foreground">
                                The sweet spot. Your rank aligns perfectly with previous years' cutoffs. You have a very high valid chance of getting a seat here.
                            </p>
                        </div>
                        <div className="space-y-4 p-4 rounded-xl hover:bg-muted/50 transition-colors">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center font-bold text-xl">
                                ✅
                            </div>
                            <h3 className="text-xl font-bold">Safe Colleges</h3>
                            <p className="text-muted-foreground">
                                Your rank is significantly better than the cutoff. These are your backup options to ensure you definitely get a seat.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Closing CTA */}
                <section className="text-center py-10">
                    <h3 className="text-2xl font-bold mb-4">Don't leave your future to chance.</h3>
                    <Link href="/search">
                        <Button size="lg" className="h-12 px-8 rounded-full">Get Started Now</Button>
                    </Link>
                </section>
            </div>
        </div>
    );
}
