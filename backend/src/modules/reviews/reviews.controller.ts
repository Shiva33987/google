import { Body, Controller, Get, Param, Post, Query, Req, UseGuards } from "@nestjs/common";
import { ReviewStatus } from "@prisma/client";
import { CurrentTenant } from "../../common/decorators/current-tenant.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { ApproveReplyDto } from "./dto/approve-reply.dto";
import { ReviewsService } from "./reviews.service";

@Controller("reviews")
@UseGuards(JwtAuthGuard)
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  list(@CurrentTenant() tenantId: string, @Query("status") status?: ReviewStatus) {
    return this.reviewsService.listByTenant(tenantId, status);
  }

  @Post(":reviewId/generate")
  generate(@CurrentTenant() tenantId: string, @Param("reviewId") reviewId: string) {
    return this.reviewsService.requestAiDraft(tenantId, reviewId);
  }

  @Post(":reviewId/approve")
  approve(
    @CurrentTenant() tenantId: string,
    @Param("reviewId") reviewId: string,
    @Body() dto: ApproveReplyDto,
    @Req() request: { headers: Record<string, string | undefined> }
  ) {
    const approverId = request.headers["x-user-id"];
    return this.reviewsService.approveDraft(tenantId, reviewId, dto.replyId, approverId);
  }
}

