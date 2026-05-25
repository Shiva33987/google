import { apiClient } from "@/lib/api-client";
import { ReviewRecord } from "@/types/review";

export async function fetchReviews() {
  const response = await apiClient.get<ReviewRecord[]>("/reviews");
  return response.data;
}

