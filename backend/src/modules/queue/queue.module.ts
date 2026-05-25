import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { QUEUE_NAMES } from "./queue.constants";
import { QueueService } from "./queue.service";

@Module({
  imports: [
    BullModule.registerQueue(
      { name: QUEUE_NAMES.reviewSync },
      { name: QUEUE_NAMES.aiGeneration },
      { name: QUEUE_NAMES.replyPublish },
      { name: QUEUE_NAMES.analytics },
      { name: QUEUE_NAMES.notifications }
    )
  ],
  providers: [QueueService],
  exports: [QueueService]
})
export class QueueModule {}

