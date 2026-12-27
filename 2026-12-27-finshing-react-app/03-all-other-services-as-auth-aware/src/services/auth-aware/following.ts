import AuthAware from "./auth-aware";
import type User from "../../models/User";

export default class FollowingService extends AuthAware {
    async getFollowing(): Promise<User[]> {
        const { data } = await this.axiosInstance<User[]>(`/follows/following`)
        return data
    }

    async follow(userId: string): Promise<void> {
        await this.axiosInstance.post(`/follows/follow/${userId}`)
    }

    async unfollow(userId: string): Promise<void> {
        await this.axiosInstance.post(`/follows/unfollow/${userId}`)
    }
}