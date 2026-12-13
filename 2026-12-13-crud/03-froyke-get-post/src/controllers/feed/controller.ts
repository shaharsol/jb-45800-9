import type { NextFunction, Request, Response } from "express";
import User from "../../models/User.js";
import Post from "../../models/Post.js";
import Comment from "../../models/Comment.js";

export async function getFeed(req: Request, res: Response, next: NextFunction) {
    
    try {
        const userId = '1230ae30-dc4f-4752-bd84-092956f5c633';

        const { following } = await User.findByPk(userId, {
            include: [ {
                model: User,
                as: 'following',
                include: [ {
                    model: Post,
                    order: [['createdAt', 'DESC']],
                    include: [ User, {
                        model: Comment,
                        include: [ User ]
                    }]
                } ]
            } ]
        })

        const feed = following.reduce((cummulative: Post[], { posts }: User) => {
            return [...cummulative, ...posts]
        }, [])

        // here we can use sort to sort the array, we can't let the db do it because it doesn't
        // return a single array of posts. so the `order` in the sequelize command, actually tells 
        // the db to sort the post PER following, but once we merge all the posts array to a single
        // array, we lose the original sort.
        // in other words, if we reduce the db response, we should also sort

        res.json(feed)

        

    } catch (err) {
        next(err)
    }

}