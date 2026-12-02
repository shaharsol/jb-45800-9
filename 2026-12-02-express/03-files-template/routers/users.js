const { Router } = require('express')
const { connectMySQL } = require('../middlewares/mysql')
const { getUser, getUsers, addUser } = require('../controllers/users/controller')
const { notSupported } = require('../middlewares/not-supported')

const usersRouter = Router()

usersRouter.use('/', connectMySQL)
usersRouter.get('/', getUsers)
usersRouter.get('/:userId', getUser)
usersRouter.post('/', addUser)
usersRouter.use('/', notSupported)

module.exports = {
    usersRouter
}