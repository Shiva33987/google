import { registerAs } from "@nestjs/config";

export default registerAs("ai", () => ({
  provider: process.env.AI_PROVIDER ?? "openai",
  model: process.env.AI_MODEL ?? "gpt-5-mini",
  openaiApiKey: process.env.OPENAI_API_KEY ?? "",
  anthropicApiKey: process.env.ANTHROPIC_API_KEY ?? ""
}));

