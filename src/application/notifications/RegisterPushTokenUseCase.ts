import { NotificationRepository } from "@/domain/notifications/repository/NotificationRepository";

export class RegisterPushTokenUseCase {
    constructor(private notificationRepository: NotificationRepository) {}

    async execute(token: string){
       await this.notificationRepository.registerPushToken(token)

    } 
}