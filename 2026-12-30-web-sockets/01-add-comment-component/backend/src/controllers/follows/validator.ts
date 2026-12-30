import Joi from 'joi'


export const userIdValidator = Joi.object({
    userId: Joi.string().uuid().required()
})
