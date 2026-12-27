import type PostComment from "./Comment";
import type Draft from "./Draft";
import type User from "./User";

export default interface Post extends Draft{
    id: string,
    userId: string,
    createdAt: string,
    user: User,
    comments: PostComment[]
}