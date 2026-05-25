export type ReviewStatus = "PENDING" | "APPROVED" | "PUBLISHED" | "REJECTED";

export type ReviewRecord = {
  id: string;
  locationName: string;
  reviewerName: string;
  rating: number;
  comment: string;
  aiDraft?: string;
  status: ReviewStatus;
  createdAt: string;
};

