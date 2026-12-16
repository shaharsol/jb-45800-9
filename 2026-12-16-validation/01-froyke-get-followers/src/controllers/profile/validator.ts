import Joi from 'joi'

export const newPostValidator = Joi.object({
    title: Joi.string().min(10).max(40).lowercase().required(),
    body: Joi.string().min(12).required(),
})
