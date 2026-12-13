import { Router } from "express";
import { getPost, getProfile } from "../controllers/profile/controller.js";

const profileRouter = Router()

profileRouter.get('/', getProfile)
profileRouter.get('/:postId', getPost)

export default profileRouter