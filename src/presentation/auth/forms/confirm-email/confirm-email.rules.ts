const regex = /^\d{6}$/;

export const confirmEmailRules = {
  required: "El código de verificación es requerido",
  validate: (value: string) =>
    regex.test(value) || "El código de verificación no es válido",
};
