import Joi from "joi";

export const postIdValidator = Joi.object({
    postId: Joi.string().uuid().required()
})