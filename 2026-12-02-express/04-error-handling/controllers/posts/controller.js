const posts = [{"id":1,"title":"vadym"},{"id":2,"title":"almog"}]

const getPosts = (req, res, next) => {
    console.log(req.query.minAge)
    console.log(req.query)
    res.json(posts)
}

const addPost = (req, res, next) => {
    // next() <- this means report success
    // next('no more storage in the database') <- this means i report an error
    // try {
    //     next()
    // } catch (e) {
    //     next(e)
    // }
    return next({
        status: 503,
        message: 'no more storage in the database'
    })
    // console.log(req.body)
    // console.log(req.db)
    // res.status(201).send('<h1>added a post...</h1>')
}

module.exports = {
    getPosts,
    addPost
}