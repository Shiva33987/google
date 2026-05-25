import { Module } from "@nestjs/common";
import { ReviewsModule } from "../reviews/reviews.module";
import { AiController } from "./ai.controller";
import { AiService } from "./ai.service";

@Module({
  imports: [ReviewsModule],
  controllers: [AiController],
  providers: [AiService],
  exports: [AiService]
})
export class AiModule {}

