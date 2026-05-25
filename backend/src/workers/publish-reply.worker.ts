import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { GoogleService } from "../modules/google/google.service";
import { QUEUE_NAMES } from "../modules/queue/queue.constants";

@Injectable()
@Processor(QUEUE_NAMES.replyPublish, { concurrency: 4 })
export class PublishReplyWorker extends WorkerHost {
  private readonly logger = new Logger(PublishReplyWorker.name);

  constructor(private readonly googleService: GoogleService) {
    super();
  }

  async process(job: Job<{ tenantId: string; replyId: string }>) {
    this.logger.log(`Publishing reply ${job.data.replyId}`);
    return this.googleService.publishReply(job.data.tenantId, job.data.replyId);
  }
}

