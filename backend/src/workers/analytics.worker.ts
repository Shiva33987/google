import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { AnalyticsService } from "../modules/analytics/analytics.service";
import { QUEUE_NAMES } from "../modules/queue/queue.constants";

@Injectable()
@Processor(QUEUE_NAMES.analytics, { concurrency: 2 })
export class AnalyticsWorker extends WorkerHost {
  private readonly logger = new Logger(AnalyticsWorker.name);

  constructor(private readonly analyticsService: AnalyticsService) {
    super();
  }

  async process(job: Job<{ tenantId: string }>) {
    this.logger.log(`Aggregating analytics for tenant ${job.data.tenantId}`);
    return this.analyticsService.getOverview(job.data.tenantId);
  }
}

