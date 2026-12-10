import { REQUEST_STATUS } from "@/domain/adoption/enums";
type StatusConfig = {
  label: string;
  badge: string;
  iconColor: string;
  transitions: string[];
};

export const STATUS_CONFIG: Record<REQUEST_STATUS, StatusConfig > = {
  PENDING: {
    label: "Pendiente",
    badge: "bg-orange-200 border border-orange-800",
    iconColor: "#f59e0b",
    transitions: ["APPROVED", "REJECTED"], 
  },
  APPROVED: {
    label: "Aprobado",
    badge: "bg-emerald-200 border border-emerald-800",
    iconColor: "#10b981",
    transitions: ["CANCELLED"],
  },  
  REJECTED: {
    label: "Rechazado",
    badge: "bg-red-200 border border-red-800",
    iconColor: "#ef4444",
    transitions: [],
  },
  CANCELLED: {
    label: "Cancelado",
    badge: "bg-gray-200 dark:bg-neutral-800 border border-gray-800",
    iconColor: "#64748b",
    transitions: [], 
  },
};

export const STATUS_TEXT_COLOR: Record<REQUEST_STATUS, string> = {
  PENDING: "text-amber-600",
  APPROVED: "text-emerald-600",
  REJECTED: "text-red-600",
  CANCELLED: "text-slate-500 dark:text-neutral-400",
};