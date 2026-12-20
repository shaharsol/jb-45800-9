import type { NextFunction, Request, Response } from "express";
import jsonwebtoken from "jsonwebtoken";
import config from 'config'
import type User from "../models/User.js";

export default function enforceAuth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.get('Authorization')

    if (!authHeader) return next({
        status: 401,
        message: 'missing Authorization header'
    })

    if (!authHeader.startsWith('Bearer')) return next({
        status: 401,
        message: 'missing Bearer keyword from Authorization header'
    })

    const [, jwt] = authHeader.split(' ')

    if (!jwt) return next({
        status: 401,
        message: 'missing jwt token'
    })

    const secret = config.get<string>('app.jwt.secret')
    try {
        const { id } = jsonwebtoken.verify(jwt, secret) as User
        req.userId = id
        next()
    } catch (e) {
        next({
            status: 401,
            message: 'jwt token could not be verified'
        })
    }
}