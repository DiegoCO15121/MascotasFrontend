export const dateMapper = (lastSeenDate: string) => {
  const [year, month, day] = lastSeenDate.split("-").map(Number);

  return new Date(year, month - 1, day);
};
