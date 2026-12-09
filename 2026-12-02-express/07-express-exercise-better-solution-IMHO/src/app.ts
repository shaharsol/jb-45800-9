import axios from 'axios'
import express, { type NextFunction, type Request, type Response } from 'express'
import { toXML } from 'jstoxml'

const port = process.env.PORT || 3000


declare global {
    namespace Express {
        interface Request {
            users: User[]
        }
    }
}

type User = {
    firstName: string
}

async function getData (req: Request, res: Response, next: NextFunction) {
    try {
        const { data: { users }} = await axios<{users: User[]}>('https://dummyjson.com/users')
        req.users = users
        next()
    } catch (e) {
        next(e)
    }
}

function filterData (req: Request<{}, {}, {}, {filter: string}>, res: Response, next: NextFunction) {
    if (req.query.filter) {
        req.users = req.users.filter(({firstName}) => firstName.includes(req.query.filter))
    }
    next()
}

function respond (req: Request, res: Response, next: NextFunction) {
    if (req.query.output === 'xml') {
        return res.send(toXML(req.users))
    } 
    res.json(req.users)
}

/*
an express server with a singe endpoint /users
it gets the users list from https://dummyjson.com/users
i can add a filter query, i.e. /users?filter=mi
i can add an output query, i.e. /users?output=xml
i can combine i.e. /users?filter=mi&output=xml
*/

const app = express()

app.get('/users', getData, filterData, respond)

app.listen(port, () => console.log(`started ts express on port ${port}`))