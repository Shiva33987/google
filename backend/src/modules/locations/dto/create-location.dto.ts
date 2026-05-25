import { IsBoolean, IsInt, IsOptional, IsString, Max, Min } from "class-validator";

export class CreateLocationDto {
  @IsString()
  googleLocationId!: string;

  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsBoolean()
  autoReplyEnabled?: boolean;

  @IsOptional()
  @IsString()
  tone?: string;

  @IsOptional()
  @IsInt()
  @Min(40)
  @Max(240)
  maxReplyWords?: number;
}

