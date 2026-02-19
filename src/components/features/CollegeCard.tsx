'use client';

import { RecommendedCollege } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, TrendingUp, IndianRupee, ExternalLink } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link"; // Corrected import (was missing)

interface CollegeCardProps {
    college: RecommendedCollege;
    isSelected: boolean;
    onToggleCompare: (id: string) => void;
}

export function CollegeCard({ college, isSelected, onToggleCompare }: CollegeCardProps) {
    const getBadgeVariant = (type: string) => {
        switch (type) {
            case 'Safe': return 'success';
            case 'Match': return 'default'; // primary blue
            case 'Dream': return 'warning'; // orange/yellow/destructive
            default: return 'default';
        }
    };

    return (
        <Card className={`flex flex-col h-full transition-all hover:shadow-md ${isSelected ? 'ring-2 ring-primary' : ''}`}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <CardTitle className="text-lg font-bold leading-tight">{college.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-[10px] h-5 px-1.5 font-normal text-muted-foreground border-muted-foreground/30">
                                {college.type}
                            </Badge>
                        </div>
                    </div>
                    <Badge variant={getBadgeVariant(college.matchType)} className="uppercase tracking-wider shrink-0">
                        {college.matchType}
                    </Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground gap-1">
                    <MapPin className="h-3 w-3" />
                    {college.city}, {college.state}
                </div>
            </CardHeader>
            <CardContent className="flex-1 pb-4">
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm mt-2">
                    <div className="col-span-2 font-medium text-primary">
                        {college.matchBranch.name}
                    </div>

                    <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground">Cutoff Rank</span>
                        <span className="font-semibold">#{college.matchBranch.cutoff_rank}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground">Avg. Package</span>
                        <span className="font-semibold text-green-600 flex items-center gap-0.5">
                            <TrendingUp className="h-3 w-3" /> {formatCurrency(college.avg_package)}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground">Fees / Year</span>
                        <span className="font-semibold flex items-center gap-0.5">
                            <IndianRupee className="h-3 w-3" /> {formatCurrency(college.fees)}
                        </span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs text-muted-foreground">NIRF Rank</span>
                        <span className="font-semibold">#{college.ranking}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="pt-0 gap-2">
                <Button
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() => onToggleCompare(college.id)}
                >
                    {isSelected ? 'Selected' : 'Compare'}
                </Button>
                <Link href={college.website} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full">
                        Apply <ExternalLink className="ml-1.5 h-3 w-3" />
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
