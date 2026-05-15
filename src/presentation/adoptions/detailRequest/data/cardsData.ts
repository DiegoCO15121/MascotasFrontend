import { REQUEST_HOUSING_TYPE } from "@/domain/adoption/enums";

export const HOUSING_LABELS: Record<REQUEST_HOUSING_TYPE, string> = {
  HOUSE: "Casa",
  APARTMENT: "Departamento",
  FARM: "Finca / Granja",
};

export const HOUSING_ICONS: Record<REQUEST_HOUSING_TYPE, string> = {
  HOUSE: "home",
  APARTMENT: "apartment",
  FARM: "grass",
};

export type BadgeVariant = "yes" | "no" | "neutral" | "info";

export const BADGE_STYLES: Record<BadgeVariant, { bg: string; text: string }> =
  {
    yes: { bg: "#EAF3DE", text: "#3B6D11" },
    no: { bg: "#FCEBEB", text: "#A32D2D" },
    neutral: { bg: "#F1EFE8", text: "#5F5E5A" },
    info: { bg: "#E6F1FB", text: "#185FA5" },
  };
