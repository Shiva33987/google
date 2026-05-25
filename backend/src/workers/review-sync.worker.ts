import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { GoogleService } from "../modules/google/google.service";
import { QUEUE_NAMES } from "../modules/queue/queue.constants";

@Injectable()
@Processor(QUEUE_NAMES.reviewSync, { concurrency: 3 })
export class ReviewSyncWorker extends WorkerHost {
  private readonly logger = new Logger(ReviewSyncWorker.name);

  constructor(private readonly googleService: GoogleService) {
    super();
  }

  async process(job: Job<{ tenantId: string; locationId: string }>) {
    this.logger.log(`Processing review sync for location ${job.data.locationId}`);
    return this.googleService.syncLocationReviews(job.data.tenantId, job.data.locationId);
  }
}

