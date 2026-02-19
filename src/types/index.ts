export interface Branch {
  name: string;
  cutoff_rank: number;
  seats: number;
}

export interface College {
  id: string;
  name: string;
  city: string;
  state: string;
  type: 'Government' | 'Private';
  branches: Branch[];
  ranking: number;
  avg_package: number; // in LPA
  fees: number; // in INR per year
  website: string;
  logo: string; // placeholder image URL
}

export interface StudentInput {
  rank: number;
  examType: string;
  preferredBranch?: string;
  preferredState?: string;
  preferredType?: string; // Government, Private, or All
  category?: string;
}

export type RecommendationType = 'Dream' | 'Match' | 'Safe';

export interface RecommendedCollege extends College {
  matchType: RecommendationType;
  matchBranch: Branch;
}
