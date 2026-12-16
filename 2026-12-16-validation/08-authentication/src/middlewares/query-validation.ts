import type { NextFunction, Request, Response } from "express";
import type { ObjectSchema } from "joi";

export default function queryValidation(validator: ObjectSchema) {
    return async function (req: Request, res: Response, next: NextFunction) {
        try {
            req.query = await validator.validateAsync(req.query)
            next()
        } catch (e) {
            next({
                status: 422,
                message: e.message || 'unprocessable entity' 
            })
        }
    }
}
