import type Post from "../../models/Post"
import AuthAware from "./auth-aware"

export default class FeedService extends AuthAware {
    async getFeed(): Promise<Post[]> {
        const { data } = await this.axiosInstance<Post[]>(`/feed`)
        return data
    }
}