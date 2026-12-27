import type { NextFunction, Request, Response } from "express";
import Comment from "../../models/Comment.js";
export async function postComment(req: Request<{postId: string}, {}, {body: string}>, res: Response, next: NextFunction) {
    try {
        const { userId } = req
        const { postId } = req.params
        const { body } = req.body

        const comment = await Comment.create({
            userId,
            postId,
            body
        })

        res.json(comment)
    } catch (e) {
        next(e)
    }
}