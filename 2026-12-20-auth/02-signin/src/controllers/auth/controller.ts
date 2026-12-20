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


export async function signup(req: Request<{}, {}, Signup>, res: Response, next: NextFunction) {
    try {

        req.body.password = hashPassword(req.body.password)

        const secret = config.get<string>('app.jwt.secret')

        const user = await User.create({...req.body})
        const jwt = jsonwebtoken.sign(user.get({ plain: true }), secret)
        res.json({ jwt })
    } catch (e) {
        next(e)
    }
}

export async function signin(req: Request<{}, {}, Signin>, res: Response, next: NextFunction) {
    try {

    } catch (e) {
        next(e)
    }
}