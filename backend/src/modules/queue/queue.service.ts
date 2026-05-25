import { InjectQueue } from "@nestjs/bullmq";
import { Injectable } from "@nestjs/common";
import { Queue } from "bullmq";
import { QUEUE_NAMES } from "./queue.constants";

@Injectable()
export class QueueService {
  constructor(
    @InjectQueue(QUEUE_NAMES.reviewSync) private readonly reviewSyncQueue: Queue,
    @InjectQueue(QUEUE_NAMES.aiGeneration) private readonly aiGenerationQueue: Queue,
    @InjectQueue(QUEUE_NAMES.replyPublish) private readonly replyPublishQueue: Queue,
    @InjectQueue(QUEUE_NAMES.analytics) private readonly analyticsQueue: Queue,
    @InjectQueue(QUEUE_NAMES.notifications) private readonly notificationsQueue: Queue
  ) {}

  enqueueReviewSync(tenantId: string, locationId: string) {
    return this.reviewSyncQueue.add(
      "sync-location-reviews",
      { tenantId, locationId },
      { attempts: 5, backoff: { type: "exponential", delay: 2_000 }, removeOnComplete: 1000 }
    );
  }

  enqueueAiGeneration(reviewId: string, tenantId: string) {
    return this.aiGenerationQueue.add(
      "generate-reply",
      { reviewId, tenantId },
      { attempts: 3, backoff: { type: "exponential", delay: 1_500 }, removeOnComplete: 2000 }
    );
  }

  enqueueReplyPublish(replyId: string, tenantId: string) {
    return this.replyPublishQueue.add(
      "publish-reply",
      { replyId, tenantId },
      { attempts: 5, backoff: { type: "exponential", delay: 5_000 }, removeOnComplete: 1000 }
    );
  }

  enqueueAnalytics(tenantId: string) {
    return this.analyticsQueue.add(
      "aggregate-kpis",
      { tenantId },
      { attempts: 2, removeOnComplete: 500 }
    );
  }

  enqueueNotification(event: string, payload: Record<string, unknown>) {
    return this.notificationsQueue.add(
      "send-notification",
      { event, payload },
      { attempts: 4, backoff: { type: "fixed", delay: 5_000 }, removeOnComplete: 1000 }
    );
  }
}

