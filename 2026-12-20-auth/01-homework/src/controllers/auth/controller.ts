import type { NextFunction, Request, Response } from "express";
import type { Signin, Signup } from "../../types/body/auth.js";
import User from "../../models/User.js";
import config from 'config'
import jsonwebtoken from "jsonwebtoken";

export async function signup(req: Request<{}, {}, Signup>, res: Response, next: NextFunction) {
    try {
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