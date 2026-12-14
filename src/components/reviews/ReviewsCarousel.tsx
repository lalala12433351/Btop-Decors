"use client";

import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import type { Review } from "@/lib/reviews";
import ReviewCard from "./ReviewCard";

export default function ReviewsCarousel({ reviews }: { reviews: Review[] }) {
  return (
    <InfiniteMovingCards items={reviews} gap={32} speed="normal" renderItem={(review) => <ReviewCard review={review} />} />
  );
}
