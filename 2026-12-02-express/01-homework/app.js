const express = require('express')

const port = process.env.PORT || 3000

const app = express()

const users = [{"id":1,"name":"vadym"},{"id":2,"name":"almog"}]
const posts = [{"id":1,"title":"vadym"},{"id":2,"title":"almog"}]

const getUsers = (req, res, next) => {
    console.log(req.query.minAge)
    console.log(req.query)
    res.json(users)
}

const getUser = (req, res, next) => {
    console.log(`will get user with id ${req.params.userId}`)
    res.send('got the required user....')
}

const addUser = (req, res, next) => {
    console.log(req.body)
    console.log(req.db)
    res.status(201).send('<h1>added a user...</h1>')
}

const notSupported = (req, res, next) => {
    res.status(405).send('<h1>method not allowed...</h1>')
}

const notFound = (req, res, next) => {
    res.status(404).send('<h1>not found...</h1>')
}

const logRequest = (req, res, next) => {
    console.log(req.db)
    next()
}

const connectMySQL = (req, res, next) => {
    console.log('connecting to mysql...')
    const db = {
        host: 'mydb.com'
    }
    req.db = db
    next()
}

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


app.use('/', express.json())
app.use('/', express.urlencoded())
app.use('/', logRequest)

app.use('/users', connectMySQL)
app.get('/users', getUsers)
app.get('/users/:userId', getUser)
app.post('/users', addUser)
app.use('/users', notSupported)

app.use('/posts', connectMongoDB)
app.get('/posts', getPosts)
app.post('/posts', addPost)
app.use('/posts', notSupported)

app.use('/', notFound)


app.listen(port, () => console.log(`server started on port ${port}`))
