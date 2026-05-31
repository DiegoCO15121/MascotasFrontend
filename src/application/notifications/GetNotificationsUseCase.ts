import { NotificationRepository } from "@/domain/notifications/repository/NotificationRepository";

export class GetNotificationsUseCase {
  constructor(private notificationRepository: NotificationRepository) {}

  async execute() {
    const response = await this.notificationRepository.getNotifications();

    return response;
  }
}
