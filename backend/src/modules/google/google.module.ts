import { Module } from "@nestjs/common";
import { ReviewsModule } from "../reviews/reviews.module";
import { GoogleController } from "./google.controller";
import { GoogleService } from "./google.service";

@Module({
  imports: [ReviewsModule],
  controllers: [GoogleController],
  providers: [GoogleService],
  exports: [GoogleService]
})
export class GoogleModule {}

