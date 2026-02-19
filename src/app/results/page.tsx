'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getRecommendations } from '@/lib/logic';
import { RecommendedCollege, StudentInput } from '@/types';
import { CollegeCard } from '@/components/features/CollegeCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function ResultsPage() {
    const searchParams = useSearchParams();
    const [recommendations, setRecommendations] = useState<RecommendedCollege[]>([]);
    const [selectedColleges, setSelectedColleges] = useState<string[]>([]);

    useEffect(() => {
        // Parse query params
        const input: StudentInput = {
            rank: parseInt(searchParams.get('rank') || '0'),
            examType: searchParams.get('examType') || 'JEE Main',
            preferredBranch: searchParams.get('branch') || 'All',
            preferredState: searchParams.get('state') || 'All',
            preferredType: searchParams.get('type') || 'All',
            category: searchParams.get('category') || 'General',
        };

        if (input.rank > 0) {
            const results = getRecommendations(input);
            setRecommendations(results);
        }
    }, [searchParams]);

    const toggleCompare = (id: string) => {
        setSelectedColleges(prev => {
            if (prev.includes(id)) {
                return prev.filter(cId => cId !== id);
            } else {
                if (prev.length >= 3) {
                    alert("You can compare up to 3 colleges at a time.");
                    return prev;
                }
                return [...prev, id];
            }
        });
    };

    return (
        <div className="container px-4 md:px-6 py-8 pb-32">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight mb-2">Recommended Colleges</h1>
                <p className="text-muted-foreground">
                    Based on your Rank <span className="font-semibold text-foreground">#{searchParams.get('rank')}</span> in {searchParams.get('examType')}.
                </p>
            </div>

            {recommendations.length === 0 ? (
                <div className="text-center py-20 bg-muted/20 rounded-lg">
                    <h3 className="text-xl font-medium mb-2">No colleges found matching your criteria.</h3>
                    <p className="text-muted-foreground mb-6">Try adjusting your filters or rank.</p>
                    <Link href="/search"><Button>Modify Search</Button></Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendations.map((college) => (
                        <CollegeCard
                            key={`${college.id}-${college.matchBranch.name}`}
                            college={college}
                            isSelected={selectedColleges.includes(college.id)}
                            onToggleCompare={toggleCompare}
                        />
                    ))}
                </div>
            )}

            {/* Floating Compare Bar */}
            {selectedColleges.length > 0 && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-foreground text-background px-6 py-4 rounded-full shadow-2xl z-50 flex items-center gap-6 animate-in slide-in-from-bottom-5">
                    <div className="text-sm font-medium">
                        {selectedColleges.length} College{selectedColleges.length > 1 ? 's' : ''} Selected
                    </div>
                    <Link href={`/compare?ids=${selectedColleges.join(',')}`}>
                        <Button size="sm" variant="secondary" className="rounded-full">
                            Compare Now <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
