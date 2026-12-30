import type { NextFunction, Request, Response } from "express";
import type { ObjectSchema } from "joi";
import validation, { ValidatedObject } from "./validation.js";

export default function bodyValidation(validator: ObjectSchema) {
    return validation(validator, ValidatedObject.Body)
}
