import { Router } from "express";
import { getProfile } from "../controllers/profile/controller.js";

const profileRouter = Router()

profileRouter.get('/', getProfile)

export default profileRouter