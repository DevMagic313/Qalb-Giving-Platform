
export interface UserProfile {
  pastDonations: {
    projectName: string;
    amount: number;
    date: string;
  }[];
  interests: string[];
  recentInteractions: {
    projectName: string;
    viewedAt: string;
    timeSpent?: string;
  }[];
}

export interface Recommendation {
  project_name: string;
  description: string;
  score: number;
  suggested_donation?: number;
}

export interface RecommendationResponse {
  recommendations: Recommendation[];
}
