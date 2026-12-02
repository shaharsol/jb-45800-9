const { Router } = require('express')

const posts = [{"id":1,"title":"vadym"},{"id":2,"title":"almog"}]

const postsRouter = Router()

const connectMongoDB = (req, res, next) => {
    console.log('connecting to mongodb...')
    const db = {
        host: 'mymongodb.com'
    }
    req.db = db
    next()
}

const getPosts = (req, res, next) => {
    console.log(req.query.minAge)
    console.log(req.query)
    res.json(posts)
}

const addPost = (req, res, next) => {
    console.log(req.body)
    console.log(req.db)
    res.status(201).send('<h1>added a post...</h1>')
}

postsRouter.use('/', connectMongoDB)
postsRouter.get('/', getPosts)
postsRouter.post('/', addPost)

module.exports = {
    postsRouter
}
