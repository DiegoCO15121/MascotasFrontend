import { getNotificationsArgs } from "../dto/getNotificationsArgs"
import { NotificationsResponse } from "../responses/getNotificationsResponse"


export interface NotificationRepository {
    registerPushToken(token: string) : Promise<void>

    getNotifications(args: getNotificationsArgs): Promise<NotificationsResponse>
}