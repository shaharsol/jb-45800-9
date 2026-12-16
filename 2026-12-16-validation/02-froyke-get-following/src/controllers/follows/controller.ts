import type { NextFunction, Request, Response } from "express";
import User from "../../models/User.js";

export async function getFollowers(req: Request, res: Response, next: NextFunction) {
    try {
        const userId = '1230ae30-dc4f-4752-bd84-092956f5c633';

        const { followers } = await User.findByPk(userId, {
            include: [ {
                model: User,
                as: 'followers'
            } ]
        })

        const followersWithoutFollow = followers.map(follow => {
            
            const ret = follow.get({plain: true})
            delete ret.Follow
            return ret
        })

        res.json(followersWithoutFollow)
    } catch(e) {
        next(e)
    }
}

export async function getFollowing(req: Request, res: Response, next: NextFunction) {
    try {
        const userId = '1230ae30-dc4f-4752-bd84-092956f5c633';

        const { following } = await User.findByPk(userId, {
            include: [ {
                model: User,
                as: 'following'
            } ]
        })

        const followingWithoutFollow = following.map(follow => {
            
            const ret = follow.get({plain: true})
            delete ret.Follow
            return ret
        })

        res.json(followingWithoutFollow)
    } catch(e) {
        next(e)
    }
}