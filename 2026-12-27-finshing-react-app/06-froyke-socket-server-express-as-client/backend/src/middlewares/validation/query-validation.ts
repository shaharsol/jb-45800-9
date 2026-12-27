import type { NextFunction, Request, Response } from "express";
import type { ObjectSchema } from "joi";
import validation, { ValidatedObject } from "./validation.js";

export default function queryValidation(validator: ObjectSchema) {
    return validation(validator, ValidatedObject.Query)
}
