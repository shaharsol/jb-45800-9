import config from 'config'
import express, { type NextFunction, type Request, type Response } from 'express'

const port = config.get<number>('app.port')
const appName = config.get<string>('app.name')
const secret = config.get<string>('app.secret')

declare global {
    namespace Express {
        interface Request {
        }
    }
}

const app = express()

app.listen(port, () => console.log(`${appName} started ts express on port ${port}, secret is ${secret}`))