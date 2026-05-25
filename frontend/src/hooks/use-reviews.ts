"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchReviews } from "@/services/reviews.service";

export function useReviews() {
  return useQuery({
    queryKey: ["reviews"],
    queryFn: fetchReviews
  });
}

