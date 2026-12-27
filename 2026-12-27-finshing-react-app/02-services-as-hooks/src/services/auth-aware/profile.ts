import AuthAware from "./auth-aware";
import type Post from "../../models/Post"
import type Draft from "../../models/Draft"

export default class ProfileService extends AuthAware {
    async getProfile(): Promise<Post[]> {
        const { data } = await this.axiosInstance<Post[]>(`${import.meta.env.VITE_WEB_SERVER}/profile`)
        return data
    }

    async deletePost(postId: string): Promise<void> {
        await this.axiosInstance.delete(`${import.meta.env.VITE_WEB_SERVER}/profile/${postId}`)
    }

    async createPost(draft: Draft): Promise<Post> {
        const { data } = await this.axiosInstance.post(`${import.meta.env.VITE_WEB_SERVER}/profile/`, draft)
        return data
    }

    async updatePost(postId: string, draft: Draft): Promise<Post> {
        const { data } = await this.axiosInstance.patch(`${import.meta.env.VITE_WEB_SERVER}/profile/${postId}`, draft)
        return data
    }
}