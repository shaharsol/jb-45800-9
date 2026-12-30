import config from 'config'
import express, { json, type NextFunction, type Request, type Response } from 'express'
import profileRouter from './routers/profile.js'
import notFound from './middlewares/not-found.js'
import logError from './middlewares/error/log-error.js'
import respondError from './middlewares/error/respond-error.js'
import sequelize from './services/db/sequelize.js'
import feedRouter from './routers/feed.js'
import followsRouter from './routers/follows.js'
import commentsRouter from './routers/comments.js'
import authRouter from './routers/auth.js'
import enforceAuth from './middlewares/enforce-auth.js'
import cors from 'cors'
import socket from './services/io/io.js'

const port = config.get<number>('app.port')
const appName = config.get<string>('app.name')
const secret = config.get<string>('app.secret')

declare global {
    namespace Express {
        interface Request {
            userId: string
        }
    }
}

const app = express()

// app.use('/', cors({
//     // origin: ['http://google.com', 'http://localhost:5137', 'whatever...']
// }))
app.use('/', cors())
app.use('/auth', authRouter)
app.use(enforceAuth)
app.use('/profile', profileRouter)
app.use('/feed', feedRouter)
app.use('/follows', followsRouter)
app.use('/comments', commentsRouter)

app.use('/', notFound)

// error middlewares
app.use('/', logError)
app.use('/', respondError)

// sequelize.sync({force: true})
const force = config.get<string>('app.forceSync')
sequelize.sync({force: !!force})

// force connection to the io server
socket.emit('connection from express', {})

app.listen(port, () => console.log(`${appName} started ts express on port ${port}, secret is ${secret}`))