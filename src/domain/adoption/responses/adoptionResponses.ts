import { REQUEST_STATUS } from "../enums";

export type AdoptionResponseType = {
  petPost: {
    petName: string;
  };
  requesterUser: {
    id: string;
    phone: string;
    profileImageUrl: string;
    person: {
      firstName: string;
      lastName: string;
    };
    shelter: {
      name: string;
      description: string;
    };
  };

  status: REQUEST_STATUS;

  createdAt: Date;
};
