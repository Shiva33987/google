import { registerAs } from "@nestjs/config";

export default registerAs("app", () => ({
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.API_PORT ?? 4000),
  prefix: process.env.API_PREFIX ?? "api/v1",
  corsOrigin: (process.env.CORS_ORIGIN ?? "http://localhost:3000").split(",")
}));

