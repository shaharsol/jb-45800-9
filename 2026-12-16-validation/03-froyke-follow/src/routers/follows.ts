import { Router } from "express";
import { follow, getFollowers, getFollowing } from "../controllers/follows/controller.js";

const followsRouter = Router()

followsRouter.get('/followers', getFollowers)
followsRouter.get('/following', getFollowing)
followsRouter.post('/follow/:userId', follow)


export default followsRouter