import { UploadImagesResponse } from "@/domain/post/responses/postResponse";

export const postImagesMapper = (data: UploadImagesResponse) => {
    return data.map(d => d.url)
}