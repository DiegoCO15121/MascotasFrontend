import { NotificationRepository } from "@/domain/notifications/repository/NotificationRepository";
import { NotificationsResponse } from "@/domain/notifications/responses/getNotificationsResponse";
import {
  NotificationsDocument,
  NotificationsQuery,
  NotificationsQueryVariables,
  RegisterPushTokenDocument,
  RegisterPushTokenMutation,
  RegisterPushTokenMutationVariables,
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";
import { getNotificationResponseMapper } from "../mappers/getNoficationResponseMapper";
import { getNotificationsArgs } from "@/domain/notifications/dto/getNotificationsArgs";

export class NotificationRepositoryImpl implements NotificationRepository {
  constructor(private apolloClient: ApolloClient) {}

  async registerPushToken(token: string): Promise<void> {
    try {
      await this.apolloClient.mutate<
        RegisterPushTokenMutation,
        RegisterPushTokenMutationVariables
      >({
        mutation: RegisterPushTokenDocument,
        variables: {
          registerPushTokenInput: {
            pushToken: token,
          },
        },
      });
    } catch (error: any) {
      throw new Error(error);
    }
  }

  async getNotifications({
    cursor,
    limit,
  }: getNotificationsArgs): Promise<NotificationsResponse> {
    try {
      const response = await this.apolloClient.query<
        NotificationsQuery,
        NotificationsQueryVariables
      >({ query: NotificationsDocument, variables: { cursor, limit } });

      if (!response.data) throw new Error("Response Error");

      const mappedResponse = getNotificationResponseMapper(response.data);

      return mappedResponse;
    } catch (error: any) {
      throw new Error(error);
    }
  }
}
