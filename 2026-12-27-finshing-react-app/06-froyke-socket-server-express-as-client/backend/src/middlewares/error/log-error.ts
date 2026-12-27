import type { NextFunction, Request, Response } from "express";

export default function logError(err: unknown, req: Request, res: Response, next: NextFunction) {
    console.error(err)
    next(err)
}