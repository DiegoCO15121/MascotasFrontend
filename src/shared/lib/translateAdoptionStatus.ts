import { REQUEST_STATUS } from "@/domain/adoption/enums";

export const translateAdoptionStatus = (status: REQUEST_STATUS | string) => {
  switch (status) {
    case REQUEST_STATUS.APPROVED:
      return "Aprobado";
    case REQUEST_STATUS.CANCELLED:
      return "Cancelado";
    case REQUEST_STATUS.PENDING:
      return "Pendiente";
    case REQUEST_STATUS.REJECTED:
      return "Rechazado";

    default:
      return "estado desconocido";
  }
};