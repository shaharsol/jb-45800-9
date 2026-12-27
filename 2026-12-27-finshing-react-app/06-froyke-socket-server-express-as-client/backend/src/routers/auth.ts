import { json, Router } from "express";
import { signin, signup } from "../controllers/auth/controller.js";

const authRouter = Router()

authRouter.use('/', json())
authRouter.post('/signup', signup)
authRouter.post('/login', signin)

export default authRouter