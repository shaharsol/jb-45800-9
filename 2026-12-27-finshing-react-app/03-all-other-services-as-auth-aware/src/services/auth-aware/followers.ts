import type User from "../../models/User";
import AuthAware from "./auth-aware";

export default class FollowersService extends AuthAware {
    async getFollowers(): Promise<User[]> {
        const { data } = await this.axiosInstance<User[]>(`/follows/followers`)
        return data
    }
}