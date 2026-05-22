import { Comment } from "../entity/Comment";

export type GetCommentsResponse = {
    cursor?: string | null,
    hasNextPage: boolean

    data: Comment[]
}