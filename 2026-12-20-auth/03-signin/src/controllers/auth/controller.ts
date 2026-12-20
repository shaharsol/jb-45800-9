import type { NextFunction, Request, Response } from "express";
import type { Signin, Signup } from "../../types/body/auth.js";
import User from "../../models/User.js";
import config from 'config'
import jsonwebtoken from "jsonwebtoken";
import { createHmac } from "node:crypto";

function hashPassword(password: string): string {
    const secret = config.get<string>('app.auth.secret')
    return createHmac('sha256', secret).update(password).digest('hex')
}

function respondJwt(res: Response, user: User) {
    const secret = config.get<string>('app.jwt.secret')
    const plain = user.get({ plain: true })
    const { password, ...safeUser } = plain
    const jwt = jsonwebtoken.sign(safeUser, secret)
    res.json({ jwt })
}


export async function signup(req: Request<{}, {}, Signup>, res: Response, next: NextFunction) {
    try {

        req.body.password = hashPassword(req.body.password)

        const user = await User.create({...req.body})
        respondJwt(res, user)
    } catch (e) {
        next(e)
    }
}

export async function signin(req: Request<{}, {}, Signin>, res: Response, next: NextFunction) {
    try {
        const password = hashPassword(req.body.password)
        const { username } = req.body

        const user = await User.findOne({ where: {
            username,
            password
        }})

        if (!user) return next({
            status: 401,
            message: 'invalid username and password combination'
        })

        const plain = user.get({ plain: true })
        respondJwt(res, user)
    } catch (e) {
        next(e)
    }
}