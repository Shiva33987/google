import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      user?: Record<string, unknown>;
    }>();
    const bearer = request.headers.authorization;

    if (!bearer) {
      throw new UnauthorizedException("Missing bearer token");
    }

    const [scheme, token] = bearer.split(" ");
    if (scheme !== "Bearer" || !token) {
      throw new UnauthorizedException("Invalid bearer token format");
    }

    const jwtSecret = this.configService.get<string>("JWT_SECRET");
    if (!jwtSecret) {
      throw new UnauthorizedException("JWT configuration missing");
    }

    try {
      request.user = (await this.jwtService.verifyAsync(token, { secret: jwtSecret })) as Record<string, unknown>;
    } catch {
      throw new UnauthorizedException("Token validation failed");
    }

    return true;
  }
}
