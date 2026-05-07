export const validateImages = (v: string[]) =>
  Array.isArray(v) && v.length > 0 ? true : "Al menos una imagen es requerida";

export const validateYear = (year: string) => {
  const currentYear = new Date().getFullYear();
  const yearNumber = Number(year);

  return yearNumber > currentYear
    ? "El año no puede ser mayor al actual"
    : currentYear - 30 > yearNumber
      ? "Año no válido"
      : true;
};
