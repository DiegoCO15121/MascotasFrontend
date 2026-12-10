export const getChangedFields = <T extends object>(
  current: T,
  original: T
): Partial<T> => {
  return Object.keys(current).reduce((acc, key) => {
    const k = key as keyof T;

    if (
      JSON.stringify(current[k]) !== JSON.stringify(original[k])
    ) {
      acc[k] = current[k];
    }

    return acc;
  }, {} as Partial<T>);
};