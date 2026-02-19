'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Label } from '@/components/ui/label'; // Oops, I haven't created Label yet, I'll use standard label for now or create it.
import { GraduationCap, MapPin, BookOpen, Calculator } from 'lucide-react';

export default function SearchPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        examType: 'JEE Main',
        rank: '',
        branch: 'All',
        state: 'All',
        type: 'All',
        category: 'General',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const queryParams = new URLSearchParams({
            examType: formData.examType,
            rank: formData.rank,
            branch: formData.branch,
            state: formData.state,
            type: formData.type,
            category: formData.category,
        });
        router.push(`/results?${queryParams.toString()}`);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container px-4 md:px-6 py-12 flex items-center justify-center min-h-[calc(100vh-140px)]">
            <Card className="w-full max-w-lg shadow-xl border-t-4 border-t-primary">
                <CardHeader>
                    <CardTitle className="text-2xl text-center">Find Your Best Fit</CardTitle>
                    <CardDescription className="text-center">
                        Enter your exam details to get personalized college recommendations.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="space-y-2">
                            <label className="text-sm font-medium flex items-center gap-2">
                                <Calculator className="h-4 w-4 text-primary" /> Exam & Rank
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <Select name="examType" value={formData.examType} onChange={handleChange}>
                                    <option value="JEE Main">JEE Main</option>
                                    <option value="JEE Advanced">JEE Advanced</option>
                                    <option value="BITSAT">BITSAT</option>
                                    <option value="MHT CET">MHT CET</option>
                                    <option value="WBJEE">WBJEE</option>
                                    <option value="KCET">KCET</option>
                                    <option value="COMEDK">COMEDK</option>
                                </Select>
                                <Input
                                    type="number"
                                    name="rank"
                                    placeholder="Enter Rank"
                                    value={formData.rank}
                                    onChange={handleChange}
                                    required
                                    min="1"
                                    className="bg-background"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="branch">Preferred Branch</Label>
                            <Select id="branch" name="branch" value={formData.branch} onChange={handleChange}>
                                <option value="All">All Branches</option>
                                <option value="Computer Science">Computer Science (CSE)</option>
                                <option value="Electrical Engineering">Electrical Engineering (EE)</option>
                                <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
                                <option value="Electronics & Comm.">Electronics & Comm. (ECE)</option>
                                <option value="Civil Engineering">Civil Engineering (CE)</option>
                                <option value="Chemical Engineering">Chemical Engineering</option>
                                <option value="Aerospace Engineering">Aerospace Engineering</option>
                                <option value="Information Technology">Information Technology (IT)</option>
                            </Select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="state">Preferred Location</Label>
                                <Select id="state" name="state" value={formData.state} onChange={handleChange}>
                                    <option value="All">All India</option>
                                    <option value="Maharashtra">Maharashtra</option>
                                    <option value="Delhi">Delhi</option>
                                    <option value="Karnataka">Karnataka</option>
                                    <option value="Tamil Nadu">Tamil Nadu</option>
                                    <option value="Uttar Pradesh">Uttar Pradesh</option>
                                    <option value="Telangana">Telangana</option>
                                    <option value="West Bengal">West Bengal</option>
                                    <option value="Rajasthan">Rajasthan</option>
                                    <option value="Punjab">Punjab</option>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="type">College Type</Label>
                                <Select id="type" name="type" value={formData.type} onChange={handleChange}>
                                    <option value="All">All (Govt + Private)</option>
                                    <option value="Government">Government Only</option>
                                    <option value="Private">Private Only</option>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium flex items-center gap-2">
                                <GraduationCap className="h-4 w-4 text-primary" /> Category
                            </label>
                            <Select name="category" value={formData.category} onChange={handleChange}>
                                <option value="General">General</option>
                                <option value="OBC">OBC</option>
                                <option value="SC">SC</option>
                                <option value="ST">ST</option>
                                <option value="EWS">EWS</option>
                            </Select>
                        </div>

                        <Button type="submit" className="w-full text-lg h-12 mt-4" disabled={!formData.rank}>
                            See My Recommendations
                        </Button>

                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
