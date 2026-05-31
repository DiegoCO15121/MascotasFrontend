import { NotificationsResponse } from "@/domain/notifications/responses/getNotificationsResponse";
import { NotificationsQuery } from "@/infrastructure/graphql/generated/graphql";
import { removeTypename } from "@/shared/lib/mapGraphqlData";

export const getNotificationResponseMapper = (data: NotificationsQuery): NotificationsResponse => {
    const mappedData = removeTypename(data)

    return mappedData.notifications as NotificationsResponse

}