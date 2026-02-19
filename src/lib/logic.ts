import { College, RecommendedCollege, StudentInput } from "@/types";
import { colleges } from "./data";

export function getRecommendations(input: StudentInput): RecommendedCollege[] {
    const recommendations: RecommendedCollege[] = [];

    colleges.forEach((college) => {
        // 1. Filter by College Type if specified (default is 'All')
        if (input.preferredType && input.preferredType !== "All" && college.type !== input.preferredType) {
            return;
        }

        // 2. Filter by Location (State) if specified
        if (input.preferredState && input.preferredState !== "All" && college.state !== input.preferredState) {
            return;
        }

        college.branches.forEach((branch) => {
            // 3. Filter by Branch if specified
            if (input.preferredBranch && input.preferredBranch !== "All" && branch.name !== input.preferredBranch) {
                return;
            }

            // 3. Logic for Dream, Match, Safe
            // Lower rank is better.
            // Example: Student Rank 1000.
            // Branch Cutoff 500  -> Student is worse (Rank > Cutoff) -> Dream (Hard)
            // Branch Cutoff 1200 -> Student is better (Rank <= Cutoff) -> Match/Safe

            const rankDiff = branch.cutoff_rank - input.rank;
            const percentDiff = (rankDiff / branch.cutoff_rank) * 100;

            let matchType: 'Dream' | 'Match' | 'Safe' | null = null;

            if (input.rank > branch.cutoff_rank) {
                // Student rank is worse than cutoff.
                // If it's within 20% range, it's a "Dream" (Aggressive).
                // Beyond that, it's virtually impossible, but for UX we can show some "Reach" colleges.
                if (input.rank <= branch.cutoff_rank * 1.5) { // 50% buffer for Dream
                    matchType = 'Dream';
                }
            } else {
                // Student rank is better than or equal to cutoff.
                // If rank is significantly better (e.g. > 1000 ranks or > 20%), it's Safe.
                // Else it's a Match.

                if (rankDiff > 2000 || percentDiff > 30) {
                    matchType = 'Safe';
                } else {
                    matchType = 'Match';
                }
            }

            // Add to recommendations if it fits one of the categories
            if (matchType) {
                recommendations.push({
                    ...college,
                    matchType,
                    matchBranch: branch,
                });
            }
        });
    });

    // Sort: Match First, then Safe, then Dream
    const typeOrder = { 'Match': 0, 'Safe': 1, 'Dream': 2 };

    return recommendations.sort((a, b) => {
        if (typeOrder[a.matchType] !== typeOrder[b.matchType]) {
            return typeOrder[a.matchType] - typeOrder[b.matchType];
        }
        return a.ranking - b.ranking; // Secondary sort by college ranking
    });
}
