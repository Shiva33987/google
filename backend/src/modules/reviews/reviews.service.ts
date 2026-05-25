import { Injectable, NotFoundException } from "@nestjs/common";
import { ReplySource, ReplyStatus, ReviewStatus } from "@prisma/client";
import { PrismaService } from "../../common/prisma/prisma.service";
import { QueueService } from "../queue/queue.service";

type SyncedReviewInput = {
  tenantId: string;
  locationId: string;
  googleReviewId: string;
  reviewerName?: string;
  reviewerLanguage?: string;
  rating: number;
  comment: string;
  createdAt?: string;
};

@Injectable()
export class ReviewsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly queueService: QueueService
  ) {}

  listByTenant(tenantId: string, status?: ReviewStatus) {
    return this.prisma.review.findMany({
      where: { tenantId, ...(status ? { status } : {}) },
      include: {
        location: true,
        replies: {
          orderBy: { createdAt: "desc" },
          take: 1
        }
      },
      orderBy: { createdAt: "desc" }
    });
  }

  async saveSyncedReview(input: SyncedReviewInput) {
    const review = await this.prisma.review.upsert({
      where: {
        tenantId_googleReviewId: {
          tenantId: input.tenantId,
          googleReviewId: input.googleReviewId
        }
      },
      create: {
        tenantId: input.tenantId,
        locationId: input.locationId,
        googleReviewId: input.googleReviewId,
        reviewerName: input.reviewerName,
        reviewerLanguage: input.reviewerLanguage,
        rating: input.rating,
        comment: input.comment,
        status: ReviewStatus.NEW,
        createdAt: input.createdAt ? new Date(input.createdAt) : undefined
      },
      update: {
        reviewerName: input.reviewerName,
        reviewerLanguage: input.reviewerLanguage,
        rating: input.rating,
        comment: input.comment
      }
    });

    await this.queueService.enqueueAiGeneration(review.id, input.tenantId);
    return review;
  }

  requestAiDraft(tenantId: string, reviewId: string) {
    return this.queueService.enqueueAiGeneration(reviewId, tenantId);
  }

  async createDraft(params: {
    tenantId: string;
    reviewId: string;
    content: string;
    provider: string;
    model: string;
    moderationScore?: number;
  }) {
    const review = await this.prisma.review.findFirst({
      where: { id: params.reviewId, tenantId: params.tenantId }
    });
    if (!review) {
      throw new NotFoundException("Review not found");
    }

    const draft = await this.prisma.reviewReply.create({
      data: {
        tenantId: params.tenantId,
        reviewId: params.reviewId,
        source: ReplySource.AI,
        status: ReplyStatus.DRAFT,
        content: params.content,
        provider: params.provider,
        model: params.model,
        moderationScore: params.moderationScore
      }
    });

    await this.prisma.review.update({
      where: { id: review.id },
      data: { status: ReviewStatus.DRAFTED }
    });

    return draft;
  }

  async approveDraft(tenantId: string, reviewId: string, replyId?: string, approverId?: string) {
    const reply =
      replyId !== undefined
        ? await this.prisma.reviewReply.findFirst({ where: { id: replyId, tenantId, reviewId } })
        : await this.prisma.reviewReply.findFirst({
            where: { tenantId, reviewId, status: ReplyStatus.DRAFT },
            orderBy: { createdAt: "desc" }
          });

    if (!reply) {
      throw new NotFoundException("Draft reply not found");
    }

    await this.prisma.reviewReply.update({
      where: { id: reply.id },
      data: {
        status: ReplyStatus.APPROVED,
        approvedById: approverId,
        approvedAt: new Date()
      }
    });

    await this.prisma.review.update({
      where: { id: reviewId },
      data: { status: ReviewStatus.APPROVED }
    });

    await this.queueService.enqueueReplyPublish(reply.id, tenantId);
    return { approved: true, replyId: reply.id };
  }

  async markPublished(tenantId: string, reviewId: string, replyId: string) {
    await this.prisma.reviewReply.update({
      where: { id: replyId },
      data: { status: ReplyStatus.PUBLISHED, publishedAt: new Date() }
    });

    const review = await this.prisma.review.findFirst({
      where: { id: reviewId, tenantId }
    });
    if (!review) {
      throw new NotFoundException("Review not found");
    }

    await this.prisma.review.update({
      where: { id: review.id },
      data: { status: ReviewStatus.PUBLISHED, repliedAt: new Date() }
    });
  }
}
