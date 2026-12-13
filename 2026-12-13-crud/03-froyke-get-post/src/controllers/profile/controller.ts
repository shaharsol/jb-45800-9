import type { NextFunction, Request, Response } from "express";
import User from "../../models/User.js";
import Post from "../../models/Post.js";
import Comment from "../../models/Comment.js";

export async function getProfile(req: Request, res: Response, next: NextFunction) {

    const userId = '1230ae30-dc4f-4752-bd84-092956f5c633';

    const { posts } = await User.findByPk(userId, {
        include: [ {
            model: Post,
            include: [ User, {
                model: Comment,
                include: [ User ]
            } ]
        } ]
    })
    res.json(posts)

    // const posts = await Post.findAll({
    //     where: {
    //         userId
    //     }
    // })
    // res.json(posts)
}

export async function getPost(req: Request<{postId: string}>, res: Response, next: NextFunction) {
    const { postId } = req.params
    const post = await Post.findByPk(postId, {
        include: [ User, {
            model: Comment,
            include: [ User ]
        } ]
    })
    res.json(post)
}
