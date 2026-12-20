export interface NotificationStrategy {
  sendNotifications(
    notification: NotificationPayload,
  ): Promise<NotificationResponse>;
}

export interface NotificationPayload {
  title: string;
  description: string;
  phone?: string;
  email?: string;
}

export interface NotificationResponse {
  ok: boolean;
}