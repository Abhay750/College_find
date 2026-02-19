'use client';

import { useSearchParams } from 'next/navigation';
import { colleges } from '@/lib/data';
import { College } from '@/types';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check, X, ArrowLeft } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"; // I need to create Table component

export default function ComparePage() {
    const searchParams = useSearchParams();
    const ids = searchParams.get('ids')?.split(',') || [];

    const selectedColleges = colleges.filter(c => ids.includes(c.id));

    if (selectedColleges.length === 0) {
        return (
            <div className="container py-20 text-center">
                <h2 className="text-2xl font-bold mb-4">No colleges selected to compare.</h2>
                <Link href="/search">
                    <Button>Find Colleges</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container px-4 md:px-6 py-12">
            <Link href="/results" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Results
            </Link>

            <h1 className="text-3xl font-bold mb-8">Compare Colleges</h1>

            <div className="overflow-x-auto border rounded-lg shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b">
                        <tr>
                            <th className="px-6 py-4 font-medium">Features</th>
                            {selectedColleges.map(college => (
                                <th key={college.id} className="px-6 py-4 font-bold text-foreground text-base">
                                    {college.name}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        <tr className="bg-background">
                            <td className="px-6 py-4 font-medium">Location</td>
                            {selectedColleges.map(college => (
                                <td key={college.id} className="px-6 py-4 text-muted-foreground">
                                    {college.city}, {college.state}
                                </td>
                            ))}
                        </tr>
                        <tr className="bg-background">
                            <td className="px-6 py-4 font-medium">NIRF Ranking</td>
                            {selectedColleges.map(college => (
                                <td key={college.id} className="px-6 py-4 font-semibold text-primary">
                                    #{college.ranking}
                                </td>
                            ))}
                        </tr>
                        <tr className="bg-background">
                            <td className="px-6 py-4 font-medium">Avg. Placement</td>
                            {selectedColleges.map(college => (
                                <td key={college.id} className="px-6 py-4 text-green-600 font-semibold">
                                    {formatCurrency(college.avg_package)}/yr
                                </td>
                            ))}
                        </tr>
                        <tr className="bg-background">
                            <td className="px-6 py-4 font-medium">Annual Fees</td>
                            {selectedColleges.map(college => (
                                <td key={college.id} className="px-6 py-4 font-medium">
                                    {formatCurrency(college.fees)}
                                </td>
                            ))}
                        </tr>
                        <tr className="bg-background">
                            <td className="px-6 py-4 font-medium">Website</td>
                            {selectedColleges.map(college => (
                                <td key={college.id} className="px-6 py-4">
                                    <a href={college.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">
                                        Visit Official Site
                                    </a>
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
