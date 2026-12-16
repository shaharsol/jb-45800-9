import type { NextFunction, Request, Response } from "express";
import type { ObjectSchema } from "joi";

export default function paramsValidation(validator: ObjectSchema) {
    return async function (req: Request, res: Response, next: NextFunction) {
        try {
            req.params = await validator.validateAsync(req.params)
            next()
        } catch (e) {
            next({
                status: 422,
                message: e.message || 'unprocessable entity' 
            })
        }
    }
}
