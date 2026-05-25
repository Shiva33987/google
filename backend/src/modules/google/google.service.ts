import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../../common/prisma/prisma.service";
import { ReviewsService } from "../reviews/reviews.service";

@Injectable()
export class GoogleService {
  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
    private readonly reviewsService: ReviewsService
  ) {}

  getOAuthUrl(tenantId: string) {
    const clientId = this.config.get<string>("google.clientId", "");
    const redirectUri = this.config.get<string>("google.redirectUri", "");
    const scope = encodeURIComponent("https://www.googleapis.com/auth/business.manage");
    const state = encodeURIComponent(tenantId);
    return `https://accounts.google.com/o/oauth2/v2/auth?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&scope=${scope}&access_type=offline&prompt=consent&state=${state}`;
  }

  async syncLocationReviews(tenantId: string, locationId: string) {
    const location = await this.prisma.location.findFirst({
      where: { id: locationId, tenantId }
    });
    if (!location) {
      throw new NotFoundException("Location not found");
    }

    // Placeholder until Google Business Profile API adapter is wired.
    const now = new Date().toISOString();
    const syntheticReviews = [
      {
        googleReviewId: `fake-${location.id}-1`,
        reviewerName: "Sample Reviewer",
        reviewerLanguage: "en",
        rating: 5,
        comment: "Amazing service and fast response.",
        createdAt: now
      }
    ];

    for (const review of syntheticReviews) {
      await this.reviewsService.saveSyncedReview({
        tenantId,
        locationId,
        ...review
      });
    }

    return { synced: syntheticReviews.length };
  }

  async publishReply(tenantId: string, replyId: string) {
    const reply = await this.prisma.reviewReply.findFirst({
      where: { id: replyId, tenantId },
      include: { review: true }
    });
    if (!reply) {
      throw new NotFoundException("Reply not found");
    }

    // Placeholder publish action until Google API integration.
    await this.reviewsService.markPublished(tenantId, reply.reviewId, reply.id);
    return { published: true, replyId: reply.id, googleReviewId: reply.review.googleReviewId };
  }
}

