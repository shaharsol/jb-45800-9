import { json, Router } from "express";
import { createPost, deletePost, getPost, getProfile, updatePost } from "../controllers/profile/controller.js";

const profileRouter = Router()

profileRouter.get('/', getProfile)
profileRouter.get('/:postId', getPost)
profileRouter.delete('/:postId', deletePost)
profileRouter.use('/', json())
profileRouter.post('/', createPost)
profileRouter.patch('/:postId', updatePost)
// profileRouter.post('/', json(), createPost)
// profileRouter.patch('/', json(), updatePost)

export default profileRouter