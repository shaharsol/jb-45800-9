import { json, Router } from "express";
import { createPost, deletePost, getPost, getProfile, updatePost } from "../controllers/profile/controller.js";
import bodyValidation from "../middlewares/validation/body-validation.js";
import { newPostValidator,  updatePostValidator } from "../controllers/profile/validator.js";
import paramsValidation from "../middlewares/validation/params-validation.js";
import { postIdValidator } from "../controllers/common/validator.js";
import enforceAuth from "../middlewares/enforce-auth.js";

const profileRouter = Router()

profileRouter.get('/', getProfile)
profileRouter.get('/:postId', paramsValidation(postIdValidator), getPost)
profileRouter.delete('/:postId', paramsValidation(postIdValidator), deletePost)
profileRouter.use('/', json())
profileRouter.post('/', bodyValidation(newPostValidator), createPost)
profileRouter.patch('/:postId', paramsValidation(postIdValidator), bodyValidation(updatePostValidator), updatePost)
// profileRouter.post('/', json(), createPost)
// profileRouter.patch('/', json(), updatePost)

export default profileRouter