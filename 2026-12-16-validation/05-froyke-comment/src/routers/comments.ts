import { Router } from "express";
import { postComment } from "../controllers/comments/controller.js";

const commentsRouter = Router()

commentsRouter.post('/:postId', postComment)

export default commentsRouter