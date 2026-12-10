import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

export async function getNotificationsPermissionStatus() {
  const { status } = await Notifications.getPermissionsAsync();

  return status;
}

export async function requestNotificationPermission() {
  const { status } = await Notifications.requestPermissionsAsync();

  return status;
}

export async function ensureNotificationPermission() {
  const currentStatus = await getNotificationsPermissionStatus();

  if (currentStatus === "granted") {
    return false;
  }

  const requestStatus = await requestNotificationPermission();

  return requestStatus === "granted";
}

export async function getPushToken() {
  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {
    throw new Error("Project ID not found");
  }

  const token = await Notifications.getExpoPushTokenAsync({
    projectId,
  });

  return token.data;
}
