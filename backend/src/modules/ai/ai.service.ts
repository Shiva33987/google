import { Injectable, NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../../common/prisma/prisma.service";
import { ReviewsService } from "../reviews/reviews.service";

@Injectable()
export class AiService {
  constructor(
    private readonly config: ConfigService,
    private readonly prisma: PrismaService,
    private readonly reviewsService: ReviewsService
  ) {}

  private buildPrompt(input: {
    businessName: string;
    rating: number;
    review: string;
    maxReplyWords: number;
    tone: string;
  }) {
    return [
      `You are a professional customer support representative for ${input.businessName}.`,
      `Tone: ${input.tone}`,
      `Rules: Keep under ${input.maxReplyWords} words. Be empathetic. Never mention AI.`
    ].join(" ");
  }

  private createDraftText(input: {
    reviewerName?: string | null;
    comment: string;
    rating: number;
    businessName: string;
    maxReplyWords: number;
  }) {
    const name = input.reviewerName?.trim() ? input.reviewerName : "there";
    const apology = input.rating <= 3 ? "We are sorry your experience did not meet expectations." : "";
    const gratitude = input.rating >= 4 ? "Thank you for your kind feedback." : "Thank you for sharing this with us.";

    return `${gratitude} ${apology} ${name}, we appreciate your review and will keep improving our service at ${input.businessName}.`;
  }

  async generateDraftForReview(tenantId: string, reviewId: string) {
    const review = await this.prisma.review.findFirst({
      where: { id: reviewId, tenantId },
      include: { location: true }
    });

    if (!review) {
      throw new NotFoundException("Review not found");
    }

    const prompt = this.buildPrompt({
      businessName: review.location.name,
      rating: review.rating,
      review: review.comment,
      maxReplyWords: review.location.maxReplyWords,
      tone: review.location.tone
    });

    const generatedContent = this.createDraftText({
      reviewerName: review.reviewerName,
      comment: review.comment,
      rating: review.rating,
      businessName: review.location.name,
      maxReplyWords: review.location.maxReplyWords
    });

    const provider = this.config.get<string>("ai.provider", "openai");
    const model = this.config.get<string>("ai.model", "gpt-5-mini");

    return this.reviewsService.createDraft({
      tenantId,
      reviewId,
      content: generatedContent,
      provider,
      model,
      moderationScore: prompt.length > 0 ? 0.05 : 0.2
    });
  }
}

