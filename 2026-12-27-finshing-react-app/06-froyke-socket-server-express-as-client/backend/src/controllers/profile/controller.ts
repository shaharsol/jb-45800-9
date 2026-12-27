import type { NextFunction, Request, Response } from "express";
import User from "../../models/User.js";
import Post from "../../models/Post.js";
import Comment from "../../models/Comment.js";
import { postIncludes } from "../../types/posts.js";
import socket from "../../services/io/io.js";

export async function getProfile(req: Request, res: Response, next: NextFunction) {

    try {
        const { userId } = req

        const { posts } = await User.findByPk(userId, {
            include: [ {
                model: Post,
                include: postIncludes
            } ]
        })
        res.json(posts)

        // const posts = await Post.findAll({
        //     where: {
        //         userId
        //     }
        // })
        // res.json(posts)

    } catch (e) {
        next(e)
    }
}

export async function getPost(req: Request<{postId: string}>, res: Response, next: NextFunction) {
    try {
        const { postId } = req.params
        const { userId } = req
        // const post = await Post.findByPk(postId, {
        //     include: postIncludes
        // })

        const post = await Post.findOne({ 
            where: {
                id: postId,
                userId
            },
            include: postIncludes
        })

        if (!post) return next({
            status: 404,
            message: 'post id not found'
        })
        
        res.json(post)

    } catch (e) {
        next(e)
    }
}

export async function deletePost(req: Request<{postId: string}>, res: Response, next: NextFunction) {
    try {
        const { postId } = req.params
        const { userId } = req
        // this is not efficient! two db accesses in order to delete a record
        // const post = await Post.findByPk(postId)
        // if(!post) return next(...)
        // await post.destroy()
        const numberOfDeletedRows = await Post.destroy({ where: { 
            id: postId,
            userId
        }})

        if (numberOfDeletedRows === 0) return next ({
            status: 404,
            message: 'you tried to delete a non existing post'
        })

        res.json({ success: true })
    } catch (e) {
        next(e)
    }
}

export async function createPost(req: Request<{}, {}, { title: string, body: string }>, res: Response, next: NextFunction) {
    try {

        const { userId } = req

        console.log(req.body)

        const newPost = await Post.create({
            ...req.body,
            userId,
            imageUrl: ''
        })

        await newPost.reload({
            include: postIncludes
        })

        res.json(newPost)

    } catch (e) {
        next(e)
    }
}

export async function updatePost(req: Request<{ postId: string }, {}, { title: string, body: string }>, res: Response, next: NextFunction) {
    try {

        const { userId } = req

        const { postId } = req.params

        console.log(req.body)

        const post = await Post.findOne({
            where: {
                id: postId,
                userId
            }, 
            include: postIncludes
        })

        if (!post) return next({
            status: 404,
            message: 'post not found for update'
        })
        if (req.body.title) post.title = req.body.title
        if (req.body.body) post.body = req.body.body
        await post.save()

        res.json(post)

        const { followers } = await User.findByPk(userId, {
            include: [ {
                model: User,
                as: 'followers'
            } ]
        })

        socket.emit('post update', {
            post,
            recipients: [post.userId, ...followers.map(({id}) => id)]
        })

    } catch (e) {
        next(e)
    }
}