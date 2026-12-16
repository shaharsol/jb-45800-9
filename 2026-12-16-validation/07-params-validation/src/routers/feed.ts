import { Router } from "express";
import { getFeed } from "../controllers/feed/controller.js";

const feedRouter = Router()

feedRouter.get('/', getFeed)

export default feedRouter