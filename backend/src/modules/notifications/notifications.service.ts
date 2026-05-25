import { Injectable } from "@nestjs/common";

@Injectable()
export class NotificationsService {
  send(event: string, payload: Record<string, unknown>) {
    return {
      queued: true,
      event,
      payload
    };
  }
}

