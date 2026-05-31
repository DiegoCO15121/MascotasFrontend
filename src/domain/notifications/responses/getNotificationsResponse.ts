import { Notification } from "../entitie/Notification";

export type NotificationsResponse = {
  hasNextPage: boolean;
  cursor: string;
  data: Notification[];
}
