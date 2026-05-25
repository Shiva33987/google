import { Controller, Param, Post, UseGuards } from "@nestjs/common";
import { CurrentTenant } from "../../common/decorators/current-tenant.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { AiService } from "./ai.service";

@Controller("ai")
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post("reviews/:reviewId/generate")
  generateForReview(@CurrentTenant() tenantId: string, @Param("reviewId") reviewId: string) {
    return this.aiService.generateDraftForReview(tenantId, reviewId);
  }
}

