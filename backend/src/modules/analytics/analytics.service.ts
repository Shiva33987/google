import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getOverview(tenantId: string) {
    const [reviewCount, avgRating, pending] = await Promise.all([
      this.prisma.review.count({ where: { tenantId } }),
      this.prisma.review.aggregate({
        where: { tenantId },
        _avg: { rating: true }
      }),
      this.prisma.review.count({
        where: {
          tenantId,
          status: { in: ["NEW", "DRAFTED", "PENDING_APPROVAL"] }
        }
      })
    ]);

    return {
      reviewCount,
      averageRating: avgRating._avg.rating ?? 0,
      pendingApprovals: pending
    };
  }
}

