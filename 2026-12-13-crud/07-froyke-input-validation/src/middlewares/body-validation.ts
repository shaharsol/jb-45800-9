import type { NextFunction, Request, Response } from "express";
import type { ObjectSchema } from "joi";

export default function bodyValidation(validator: ObjectSchema) {
    return async function (req: Request, res: Response, next: NextFunction) {
        try {
            req.body = await validator.validateAsync(req.body)
            next()
        } catch (e) {
            next({
                status: 422,
                message: e.message || 'unprocessable entity' 
            })
        }
    }
}
