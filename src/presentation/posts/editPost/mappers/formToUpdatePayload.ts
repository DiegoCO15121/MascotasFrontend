import { POST_TYPE } from "@/domain/post/enums";
import { UpdatePostData } from "@/domain/post/dto/updatePostData";
import { UpdatePostFormValuesType } from "../form/updatePost.type";
import { formatDate } from "../../createPost/lib/formatDate";
import { formatTime } from "../../createPost/lib/formatTime";

export const formToUpdatePayload = (
  data: Partial<UpdatePostFormValuesType>,
): UpdatePostData => {
  const {
    postType,
    yearOfBirth,
    lastSeenDate,
    lastSeenTime,
    reward,
    additionalInfo,
    isSterilized,
    isVaccinated,
    breedName,
    specie,
    ...rest
  } = data;

  return {
    ...rest,

    ...(data.isSterilized !== undefined && {
      isSterilized: data.isSterilized === "t",
    }),

    ...(data.isVaccinated !== undefined && {
      isVaccinated: data.isVaccinated === "t",
    }),

    ...(yearOfBirth !== undefined && {
      yearOfBirth: Number(yearOfBirth),
    }),

    ...(data.postType !== POST_TYPE.ADOPTION && {
      lostPost: {
        lastSeenDate: formatDate(lastSeenDate!),

        lastSeenTime: formatTime(lastSeenTime!),

        ...(reward !== undefined && {
          reward: Number(reward),
        }),

        ...(additionalInfo !== undefined && {
          additionalInfo,
        }),
      },
    }),
  };
};
