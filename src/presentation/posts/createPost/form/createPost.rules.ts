export const validateImages = (v: string[]) =>
        Array.isArray(v) && v.length > 0
          ? true
          : "Al menos una imagen es requerida"