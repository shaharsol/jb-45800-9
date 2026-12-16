import { Router } from "express";
import { getFollowers, getFollowing } from "../controllers/follows/controller.js";

const followsRouter = Router()

followsRouter.get('/followers', getFollowers)
followsRouter.get('/following', getFollowing)

export default followsRouter