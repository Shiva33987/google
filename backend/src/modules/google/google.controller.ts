import { Controller, Get, Param, Post, Query, UseGuards } from "@nestjs/common";
import { CurrentTenant } from "../../common/decorators/current-tenant.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { GoogleService } from "./google.service";

@Controller("google")
export class GoogleController {
  constructor(private readonly googleService: GoogleService) {}

  @Get("oauth/url")
  @UseGuards(JwtAuthGuard)
  oauthUrl(@CurrentTenant() tenantId: string) {
    return { url: this.googleService.getOAuthUrl(tenantId) };
  }

  @Get("oauth/callback")
  oauthCallback(@Query("code") code?: string, @Query("state") state?: string) {
    return {
      connected: Boolean(code),
      codeReceived: Boolean(code),
      tenantState: state ?? null
    };
  }

  @Post("locations/:locationId/sync")
  @UseGuards(JwtAuthGuard)
  syncLocation(@CurrentTenant() tenantId: string, @Param("locationId") locationId: string) {
    return this.googleService.syncLocationReviews(tenantId, locationId);
  }
}
