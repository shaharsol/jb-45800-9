import type { NextFunction, Request, Response } from "express";
import Comment from "../../models/Comment.js";
import User from "../../models/User.js";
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

        await comment.reload({ include: [ User ] })

        res.json(comment)
    } catch (e) {
        next(e)
    }
}