import axios from 'axios'
import express, { type NextFunction, type Request, type Response } from 'express'
import { toXML } from 'jstoxml'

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

type User = {
    firstName: string
}

async function users (req: Request, res: Response, next: NextFunction) {
    try {
        const { data: { users }} = await axios<{users: User[]}>('https://dummyjson.com/users')
        let filteredUsers: User[];

        if (req.query.filter) {
            filteredUsers = users.filter(({firstName}) => firstName.includes(req.query.filter as string))
        } else {
            filteredUsers = users
        }

        if (req.query.output === 'xml') {
            res.send(toXML(filteredUsers))
        } else {
            res.json(filteredUsers)
        }

    } catch (e) {
        next(e)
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

app.get('/users', users)

app.listen(port, () => console.log(`started ts express on port ${port}`))