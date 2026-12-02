const { Router } = require('express')

const users = [{"id":1,"name":"vadym"},{"id":2,"name":"almog"}]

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
const connectMySQL = (req, res, next) => {
    console.log('connecting to mysql...')
    const db = {
        host: 'mydb.com'
    }
    req.db = db
    next()
}

const usersRouter = Router()

usersRouter.use('/', connectMySQL)
usersRouter.get('/', getUsers)
usersRouter.get('/:userId', getUser)
usersRouter.post('/', addUser)


module.exports = {
    usersRouter
}