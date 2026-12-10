import { POST_TYPE } from "@/domain/post/enums";
import { UpdatePostData } from "@/domain/post/dto/updatePostData";
import { UpdatePostFormValuesType } from "../form/updatePost.type";
import { formatDate } from "../../createPost/lib/formatDate";
import { formatTime } from "../../createPost/lib/formatTime";

export const formToUpdatePayload = ({data, postType}:
  {data: Partial<UpdatePostFormValuesType>,
  postType?: POST_TYPE}
): UpdatePostData => {
  const {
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

    ...(postType === POST_TYPE.LOST && {
      lostPost: {
        

        lastSeenDate: formatDate(data.lastSeenDate ?? new Date()),

        lastSeenTime: formatTime(lastSeenTime?? new Date()),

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
