import type { NextFunction, Request, Response } from "express";
import type { ObjectSchema } from "joi";

export enum ValidatedObject {
    Query =  'Query',
    Params = 'Params',
    Body = 'Body'
}

export default function validation(validator: ObjectSchema, validatedObject: ValidatedObject) {
    return async function (req: Request, res: Response, next: NextFunction) {
        try {
            let objectToValidate: any;
            switch (validatedObject) {
                case ValidatedObject.Body:
                    objectToValidate = req.body
                    break
                case ValidatedObject.Params:
                    objectToValidate = req.params
                    break
                case ValidatedObject.Query:
                    objectToValidate = req.query
                    break
            }
            objectToValidate = await validator.validateAsync(objectToValidate)
            next()
        } catch (e) {
            next({
                status: 422,
                message: e.message || 'unprocessable entity' 
            })
        }
    }
}
