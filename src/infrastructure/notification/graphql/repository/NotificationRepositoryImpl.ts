import { Notification } from "@/domain/notifications/entitie/Notification";
import { NotificationRepository } from "@/domain/notifications/repository/NotificationRepository";
import {
  RegisterPushTokenDocument,
  RegisterPushTokenMutation,
  RegisterPushTokenMutationVariables,
} from "@/infrastructure/graphql/generated/graphql";
import { ApolloClient } from "@apollo/client";

export class NotificationRepositoryImpl implements NotificationRepository {
  constructor(private apolloClient: ApolloClient) {}

  async registerPushToken(token: string): Promise<void> {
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
  }

  async getNotifications(): Promise<Notification[]> {
    return [];
  }
}
