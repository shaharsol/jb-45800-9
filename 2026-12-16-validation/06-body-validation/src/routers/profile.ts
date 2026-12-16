import { json, Router } from "express";
import { createPost, deletePost, getPost, getProfile, updatePost } from "../controllers/profile/controller.js";
import bodyValidation from "../middlewares/body-validation.js";
import { newPostValidator, updatePostValidator } from "../controllers/profile/validator.js";

const profileRouter = Router()

profileRouter.get('/', getProfile)
profileRouter.get('/:postId', getPost)
profileRouter.delete('/:postId', deletePost)
profileRouter.use('/', json())
profileRouter.post('/', bodyValidation(newPostValidator), createPost)
profileRouter.patch('/:postId', bodyValidation(updatePostValidator), updatePost)
// profileRouter.post('/', json(), createPost)
// profileRouter.patch('/', json(), updatePost)

export default profileRouter