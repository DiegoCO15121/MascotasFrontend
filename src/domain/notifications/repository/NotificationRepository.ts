import { Notification } from "../entitie/Notification"

export interface NotificationRepository {
    registerPushToken(token: string) : Promise<void>

    getNotifications(): Promise<Notification[]>
}