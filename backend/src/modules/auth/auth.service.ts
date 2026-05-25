import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { MembershipRole } from "@prisma/client";
import { PrismaService } from "../../common/prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.upsert({
      where: { email: dto.email.toLowerCase() },
      update: {},
      create: { email: dto.email.toLowerCase() }
    });

    const defaultSlug = dto.tenantSlug ?? "default-tenant";
    const tenant = await this.prisma.tenant.upsert({
      where: { slug: defaultSlug },
      update: {},
      create: { name: "Default Tenant", slug: defaultSlug }
    });

    const membership = await this.prisma.membership.upsert({
      where: {
        tenantId_userId: {
          tenantId: tenant.id,
          userId: user.id
        }
      },
      create: {
        tenantId: tenant.id,
        userId: user.id,
        role: MembershipRole.OWNER
      },
      update: {}
    });

    const payload = {
      sub: user.id,
      email: user.email,
      tenantId: tenant.id,
      role: membership.role
    };

    return {
      accessToken: await this.jwtService.signAsync(payload),
      tenant,
      user
    };
  }
}

