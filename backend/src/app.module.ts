import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_GUARD } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import aiConfig from "./config/ai.config";
import appConfig from "./config/app.config";
import databaseConfig from "./config/database.config";
import { validateEnv } from "./config/env.validation";
import googleConfig from "./config/google.config";
import redisConfig from "./config/redis.config";
import { PrismaModule } from "./common/prisma/prisma.module";
import { RolesGuard } from "./common/guards/roles.guard";
import { JwtAuthGuard } from "./common/guards/jwt-auth.guard";
import { HealthModule } from "./modules/health/health.module";
import { QueueModule } from "./modules/queue/queue.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { LocationsModule } from "./modules/locations/locations.module";
import { ReviewsModule } from "./modules/reviews/reviews.module";
import { AiModule } from "./modules/ai/ai.module";
import { GoogleModule } from "./modules/google/google.module";
import { AnalyticsModule } from "./modules/analytics/analytics.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { AdminModule } from "./modules/admin/admin.module";
import { ReviewSyncWorker } from "./workers/review-sync.worker";
import { AiReplyWorker } from "./workers/ai-reply.worker";
import { PublishReplyWorker } from "./workers/publish-reply.worker";
import { AnalyticsWorker } from "./workers/analytics.worker";
import { NotificationsWorker } from "./workers/notifications.worker";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [appConfig, databaseConfig, redisConfig, aiConfig, googleConfig],
      validate: validateEnv
    }),
    ThrottlerModule.forRoot([
      {
        name: "default",
        ttl: 60_000,
        limit: 120
      }
    ]),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          url: config.get<string>("redis.url")
        }
      })
    }),
    PrismaModule,
    HealthModule,
    QueueModule,
    AuthModule,
    UsersModule,
    LocationsModule,
    ReviewsModule,
    AiModule,
    GoogleModule,
    AnalyticsModule,
    NotificationsModule,
    AdminModule
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
    JwtAuthGuard,
    ReviewSyncWorker,
    AiReplyWorker,
    PublishReplyWorker,
    AnalyticsWorker,
    NotificationsWorker
  ]
})
export class AppModule {}
