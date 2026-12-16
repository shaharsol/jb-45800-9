import { Router } from "express";
import { postComment } from "../controllers/comments/controller.js";
import bodyValidation from "../middlewares/body-validation.js";
import { newCommentValidator } from "../controllers/comments/validator.js";

const commentsRouter = Router()

commentsRouter.post('/:postId', bodyValidation(newCommentValidator) ,postComment)

export default commentsRouter