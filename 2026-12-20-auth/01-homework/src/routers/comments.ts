import { json, Router } from "express";
import { postComment } from "../controllers/comments/controller.js";
import bodyValidation from "../middlewares/validation/body-validation.js";
import { newCommentValidator } from "../controllers/comments/validator.js";
import paramsValidation from "../middlewares/validation/params-validation.js";
import { postIdValidator } from "../controllers/common/validator.js";

const commentsRouter = Router()

commentsRouter.post('/:postId',
     paramsValidation(postIdValidator), 
     json(), 
     bodyValidation(newCommentValidator),
     postComment
)

export default commentsRouter