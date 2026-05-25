import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { AiService } from "../modules/ai/ai.service";
import { QUEUE_NAMES } from "../modules/queue/queue.constants";

@Injectable()
@Processor(QUEUE_NAMES.aiGeneration, { concurrency: 6 })
export class AiReplyWorker extends WorkerHost {
  private readonly logger = new Logger(AiReplyWorker.name);

  constructor(private readonly aiService: AiService) {
    super();
  }

  async process(job: Job<{ tenantId: string; reviewId: string }>) {
    this.logger.log(`Generating AI draft for review ${job.data.reviewId}`);
    return this.aiService.generateDraftForReview(job.data.tenantId, job.data.reviewId);
  }
}

