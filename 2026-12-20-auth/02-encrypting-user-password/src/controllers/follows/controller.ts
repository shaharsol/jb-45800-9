import type { NextFunction, Request, Response } from "express";
import User from "../../models/User.js";
import Follow from "../../models/Follow.js";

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

export async function follow(req: Request<{userId: string}>, res: Response, next: NextFunction) {
    try {
        const followerId = '1230ae30-dc4f-4752-bd84-092956f5c633';

        const { userId: followeeId } = req.params

        const follow = await Follow.create({
            followerId,
            followeeId
        })

        res.json(follow)

    } catch(e) {
        if (e.name === 'SequelizeUniqueConstraintError') return next ({
            status: 404,
            message: 'tried to follow someone you already follow'
        })
        next(e)
    }
}

export async function unfollow(req: Request<{userId: string}>, res: Response, next: NextFunction) {
    try {
        const followerId = '1230ae30-dc4f-4752-bd84-092956f5c633';

        const { userId: followeeId } = req.params

        const numberOfRows = await Follow.destroy({
            where: {
                followerId,
                followeeId
            }
        })

        if (numberOfRows === 0) return next({
            status: 404,
            message: 'tried to unfollow someone you are not already following'
        })

        res.json({ success: true })

    } catch(e) {
        next(e)
    }
}