import type { NextFunction, Request, Response } from "express";

export function getProfile(req: Request, res: Response, next: NextFunction) {
    res.json({success: true})
}
