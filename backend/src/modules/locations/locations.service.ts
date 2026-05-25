import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../common/prisma/prisma.service";
import { CreateLocationDto } from "./dto/create-location.dto";

@Injectable()
export class LocationsService {
  constructor(private readonly prisma: PrismaService) {}

  create(tenantId: string, dto: CreateLocationDto) {
    return this.prisma.location.create({
      data: {
        tenantId,
        googleLocationId: dto.googleLocationId,
        name: dto.name,
        address: dto.address,
        autoReplyEnabled: dto.autoReplyEnabled ?? false,
        tone: dto.tone ?? "Professional and empathetic",
        maxReplyWords: dto.maxReplyWords ?? 120
      }
    });
  }

  list(tenantId: string) {
    return this.prisma.location.findMany({
      where: { tenantId },
      orderBy: { createdAt: "desc" }
    });
  }
}

