import { Controller, Get, UseGuards } from "@nestjs/common";
import { MembershipRole } from "@prisma/client";
import { CurrentTenant } from "../../common/decorators/current-tenant.decorator";
import { Roles } from "../../common/decorators/roles.decorator";
import { JwtAuthGuard } from "../../common/guards/jwt-auth.guard";
import { AdminService } from "./admin.service";

@Controller("admin")
@UseGuards(JwtAuthGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("tenants")
  @Roles(MembershipRole.OWNER, MembershipRole.ADMIN)
  listTenants() {
    return this.adminService.listTenants();
  }

  @Get("audit-logs")
  @Roles(MembershipRole.OWNER, MembershipRole.ADMIN, MembershipRole.MANAGER)
  listAuditLogs(@CurrentTenant() tenantId: string) {
    return this.adminService.listAuditLogs(tenantId);
  }
}

