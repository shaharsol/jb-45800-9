import User from "../models/User.js";
import Comment from "../models/Comment.js";

export const postIncludes = [ User, {
    model: Comment,
    include: [ User ]
}]