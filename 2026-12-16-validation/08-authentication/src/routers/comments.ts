import { json, Router } from "express";
import { postComment } from "../controllers/comments/controller.js";
import bodyValidation from "../middlewares/body-validation.js";
import { newCommentValidator, postIdValidator } from "../controllers/comments/validator.js";
import paramsValidation from "../middlewares/params-validation.js";

const commentsRouter = Router()

commentsRouter.post('/:postId',
     paramsValidation(postIdValidator), 
     json(), 
     bodyValidation(newCommentValidator),
     postComment
)

export default commentsRouter