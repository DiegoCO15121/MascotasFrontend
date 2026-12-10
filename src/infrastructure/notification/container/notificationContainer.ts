import { ApolloClient } from "@apollo/client";
import { NotificationRepositoryImpl } from "../graphql/repository/NotificationRepositoryImpl";
import { RegisterPushTokenUseCase } from "@/application/notifications/RegisterPushTokenUseCase";
import { GetNotificationsUseCase } from "@/application/notifications/GetNotificationsUseCase";

export const createNotificationContainer = ({
  apolloClient,
}: {
  apolloClient: ApolloClient;
}) => {
  const notificationRepository = new NotificationRepositoryImpl(apolloClient);

  return {
    registerPushTokenUseCase: new RegisterPushTokenUseCase(
      notificationRepository,
    ),
    getNotificationsUseCase: new GetNotificationsUseCase(
      notificationRepository,
    ),
  };
};
