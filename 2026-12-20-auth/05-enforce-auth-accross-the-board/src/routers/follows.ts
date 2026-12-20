import { Router } from "express";
import { follow, getFollowers, getFollowing, unfollow } from "../controllers/follows/controller.js";
import paramsValidation from "../middlewares/validation/params-validation.js";
import { userIdValidator } from "../controllers/follows/validator.js";
import enforceAuth from "../middlewares/enforce-auth.js";

const followsRouter = Router()

followsRouter.get('/followers', getFollowers)
followsRouter.get('/following', getFollowing)
followsRouter.post('/follow/:userId', paramsValidation(userIdValidator), follow)
followsRouter.post('/unfollow/:userId', paramsValidation(userIdValidator), unfollow)


export default followsRouter