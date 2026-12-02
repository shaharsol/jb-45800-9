const { Router } = require('express')
const { connectMongoDB } = require('../middlewares/mongodb')
const { getPosts, addPost } = require('../controllers/posts/controller')
const { notSupported } = require('../middlewares/not-supported')

const postsRouter = Router()

postsRouter.use('/', connectMongoDB)
postsRouter.get('/', getPosts)
postsRouter.post('/', addPost)
postsRouter.use('/', notSupported)

module.exports = {
    postsRouter
}
