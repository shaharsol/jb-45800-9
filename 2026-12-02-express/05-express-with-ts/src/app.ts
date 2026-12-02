import express, { type NextFunction, type Request, type Response } from 'express'

const port = process.env.PORT || 3000

// interface MyRequest extends Request {
//     db: {
//         host: string,
//         port: number
//     },
//     username: string
// }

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

// function connectMySQL (req: MyRequest, res: Response, next: NextFunction) {
function connectMySQL (req: Request, res: Response, next: NextFunction) {
    req.db = { host: 'myggddddddgggdb.com', port: 3306 }
    next()
}

function addUser (req: Request, res: Response, next: NextFunction) {
    console.log(req.db)
    res.json({id: 1, name: 'shuki'})
}

const app = express()

app.use('/', connectMySQL)
app.get('/', addUser)

app.listen(port, () => console.log(`started ts express on port ${port}`))