import Joi from 'joi'

export const newPostValidator = Joi.object({
    title: Joi.string().min(10).max(40).lowercase().required(),
    body: Joi.string().min(12).required(),
})

export const updatePostValidator = Joi.object({
    title: Joi.string().min(10).max(40).lowercase().optional(),
    body: Joi.string().min(12).optional(),
})

export const postIdValidator = Joi.object({
    postId: Joi.string().uuid().required()
})
