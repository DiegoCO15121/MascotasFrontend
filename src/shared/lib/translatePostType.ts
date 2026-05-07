import { POST_TYPE } from "@/domain/post/enums";

export const translatePostType = (postType: POST_TYPE) => {
  return postType === POST_TYPE.ADOPTION ? "Adopción" : "^Pérdida";
};
