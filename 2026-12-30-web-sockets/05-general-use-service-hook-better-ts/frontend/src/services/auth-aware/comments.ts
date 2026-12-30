import type PostComment from "../../models/Comment";
import type CommentDraft from "../../models/CommentDraft";
import AuthAware from "./auth-aware";

export default class CommentsService extends AuthAware {
    async postComment(postId: string, draft: CommentDraft): Promise<PostComment> {
        const { data } = await this.axiosInstance.post<PostComment>(`/comments/${postId}`, draft)
        return data
    }
}