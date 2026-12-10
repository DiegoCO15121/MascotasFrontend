export const timeMapper = (lastSeenTime: string): Date => {
  const [hours, minutes, seconds] = lastSeenTime
    .split(":")
    .map(Number);

  const timePickerValue = new Date();

  timePickerValue.setHours(hours, minutes, seconds, 0);

  return timePickerValue;
};