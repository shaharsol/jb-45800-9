import express, { type NextFunction, type Request, type Response } from 'express'

const port = process.env.PORT || 3000


declare global {
    namespace Express {
        interface Request {
            db: {
                host: string,
                port: number
            }
        }
    }
}

/*
an express server with a singe endpoint /users
it gets the users list from https://dummyjson.com/users
i can add a filter query, i.e. /users?filter=mi
i can add an output query, i.e. /users?output=xml
i can combine i.e. /users?filter=mi&output=xml
*/

const app = express()


app.listen(port, () => console.log(`started ts express on port ${port}`))