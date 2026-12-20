export interface NotificationStrategy {
  sendNotifications(
    notification: NotificationPayload,
  ): Promise<NotificationResponse>;
}

export interface NotificationPayload {
  title: string;
  description: string;
}

export interface NotificationResponse {
  ok: boolean;
}