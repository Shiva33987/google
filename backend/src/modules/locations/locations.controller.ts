import { Body, Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import { CurrentTenant } from "../../common/decorators/current-tenant.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { QueueService } from "../queue/queue.service";
import { CreateLocationDto } from "./dto/create-location.dto";
import { LocationsService } from "./locations.service";

@Controller("locations")
@UseGuards(JwtAuthGuard)
export class LocationsController {
  constructor(
    private readonly locationsService: LocationsService,
    private readonly queueService: QueueService
  ) {}

  @Get()
  list(@CurrentTenant() tenantId: string) {
    return this.locationsService.list(tenantId);
  }

  @Post()
  create(@CurrentTenant() tenantId: string, @Body() dto: CreateLocationDto) {
    return this.locationsService.create(tenantId, dto);
  }

  @Post(":locationId/sync")
  syncLocation(@CurrentTenant() tenantId: string, @Param("locationId") locationId: string) {
    return this.queueService.enqueueReviewSync(tenantId, locationId);
  }
}

