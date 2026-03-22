export type TaskCategorySlug =
  | "errands"
  | "tutoring"
  | "event"
  | "delivery";

export interface Task {
  id: string;
  title: string;
  description: string;
  /** Full line for cards, e.g. "2 km away • Telibandha, Raipur" */
  location: string;
  price: number;
  tags: string[];
  category: TaskCategorySlug;
  employerName: string;
  employerVerified: boolean;
  employerRating: number;
  employerJobsCompleted: number;
  distanceKm?: number;
  postedAgo: string;
  urgent: boolean;
  availableNow: boolean;
}

export interface Rental {
  id: string;
  title: string;
  pricePerMonth: number;
  location: string;
}
