import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Search, TrendingUp, ShieldCheck, Zap, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section with Glassmorphism */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-sky-50 -z-20" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/30 rounded-full blur-[80px] -z-10" />

        <div className="container px-4 md:px-6 relative z-10 text-center">
          <div className="inline-block px-3 py-1 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full backdrop-blur-sm border border-primary/20">
            🚀 #1 AI College Recommender
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
            Discover Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-600">Perfect College</span> Match
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
            Stop guessing. Start achieving. Our advanced AI analyzes thousands of data points to predict your best college fits based on your rank, branch, and preferences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/search">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Find My College <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-secondary/50 backdrop-blur-sm">
                How It Works
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto border-t border-border/50 pt-8">
            <div>
              <div className="text-3xl font-bold text-foreground">500+</div>
              <div className="text-muted-foreground text-sm">Top Colleges</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground">98%</div>
              <div className="text-muted-foreground text-sm">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground">50k+</div>
              <div className="text-muted-foreground text-sm">Students Helped</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-foreground">Free</div>
              <div className="text-muted-foreground text-sm">To Use</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white/50 backdrop-blur-sm">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Why Choose CollegeMatch AI?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We replace chaos with clarity. Here is how we help you secure your seat.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Search className="h-8 w-8 text-white" />}
              title="Smart Filtering"
              color="bg-blue-500"
              description="Filter by Government vs. Private, State, Branch, and more. We tailor results to your specific needs."
            />
            <FeatureCard
              icon={<TrendingUp className="h-8 w-8 text-white" />}
              title="Predictive Analysis"
              color="bg-green-500"
              description="Our 'Dream, Match, Safe' system categorizes colleges based on your winning probability using historical cutoffs."
            />
            <FeatureCard
              icon={<ShieldCheck className="h-8 w-8 text-white" />}
              title="Unbiased Comparison"
              color="bg-purple-500"
              description="Compare fees, placements, and rankings side-by-side. No hidden ads, just pure data."
            />
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-secondary/20">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Your journey to your dream college in 3 simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <StepCard
              number="01"
              title="Enter Your Details"
              description="Input your Exam Rank, Category, and preferences like Branch or Location."
            />
            <div className="hidden md:block absolute top-8 left-1/3 w-1/3 h-0.5 border-t-2 border-dashed border-muted-foreground/30" />
            <StepCard
              number="02"
              title="Get Recommendations"
              description="Our AI engine scans 500+ colleges to find the best matches for your profile."
            />
            <div className="hidden md:block absolute top-8 right-1/3 w-1/3 h-0.5 border-t-2 border-dashed border-muted-foreground/30" />
            <StepCard
              number="03"
              title="Compare & Apply"
              description="Shortlist your favorites, compare them, and apply directly via official links."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container px-4 md:px-6">
          <div className="bg-primary rounded-3xl p-12 md:p-20 text-center text-primary-foreground relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 relative z-10">Ready to secure your future?</h2>
            <p className="text-primary-foreground/80 text-xl mb-10 max-w-2xl mx-auto relative z-10">
              Join thousands of students who found their perfect college match with us.
            </p>
            <Link href="/search" className="relative z-10">
              <Button size="lg" variant="secondary" className="h-14 px-10 text-lg rounded-full font-bold shadow-lg text-primary hover:text-primary">
                Start for Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <Card className="border-none shadow-xl bg-white/50 backdrop-blur-md hover:scale-105 transition-transform duration-300">
      <CardHeader>
        <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center mb-4 shadow-lg`}>
          {icon}
        </div>
        <CardTitle className="text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  )
}

function StepCard({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center text-center relative z-10">
      <div className="w-16 h-16 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center text-2xl font-bold text-primary mb-6 shadow-md">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}
