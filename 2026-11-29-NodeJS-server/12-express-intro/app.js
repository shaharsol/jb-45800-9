const express = require('express')

const port = process.env.PORT || 3000

const app = express()

const users = [{"id":1,"name":"vadym"},{"id":2,"name":"almog"}]

const getUsers = (req, res, next) => {
    res.json(users)
}

const addUser = (req, res, next) => {
    res.status(201).send('<h1>added a user...</h1>')
}

const notSupported = (req, res, next) => {
    res.status(405).send('<h1>method not allowed...</h1>')
}

const notFound = (req, res, next) => {
    res.status(404).send('<h1>not found...</h1>')
}

const logRequest = (req, res, next) => {
    console.log(req)
    next()
}

const connectMySQL = (req, res, next) => {
    console.log('connecting to mysql...')
    next()
}

// use employ a match condition of "starts with"
// get, post, patch, put, delete etc http verbs, employ the match condition of ===
app.use('/', logRequest) // will apply to /, /users, /posts, /fsdfsd/fsd/fsd/fsd/
app.use('/users', connectMySQL)
app.get('/users', getUsers)
app.post('/users', addUser)
app.use('/users', notSupported) // will aply to /users, /users/jhellop
app.use('/', notFound)


app.listen(port, () => console.log(`server started on port ${port}`))
