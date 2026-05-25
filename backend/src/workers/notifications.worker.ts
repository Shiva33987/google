import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Injectable, Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { NotificationsService } from "../modules/notifications/notifications.service";
import { QUEUE_NAMES } from "../modules/queue/queue.constants";

@Injectable()
@Processor(QUEUE_NAMES.notifications, { concurrency: 4 })
export class NotificationsWorker extends WorkerHost {
  private readonly logger = new Logger(NotificationsWorker.name);

  constructor(private readonly notificationsService: NotificationsService) {
    super();
  }

  async process(job: Job<{ event: string; payload: Record<string, unknown> }>) {
    this.logger.log(`Dispatching notification for event ${job.data.event}`);
    return this.notificationsService.send(job.data.event, job.data.payload);
  }
}

