import { Router } from "express";
import { getFollowers } from "../controllers/follows/controller.js";

const followsRouter = Router()

followsRouter.get('/followers', getFollowers)

export default followsRouter