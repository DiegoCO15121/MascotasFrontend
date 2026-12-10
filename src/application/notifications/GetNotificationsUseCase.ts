import { getNotificationsArgs } from "@/domain/notifications/dto/getNotificationsArgs";
import { NotificationRepository } from "@/domain/notifications/repository/NotificationRepository";

export class GetNotificationsUseCase {
  constructor(private notificationRepository: NotificationRepository) {}

  async execute(args: getNotificationsArgs) {
    const response = await this.notificationRepository.getNotifications(args);

    return response;
  }
}
