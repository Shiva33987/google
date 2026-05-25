import { IsOptional, IsString } from "class-validator";

export class ApproveReplyDto {
  @IsOptional()
  @IsString()
  replyId?: string;
}

