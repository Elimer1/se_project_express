const { Joi, celebrate } = require("celebrate");
const validator = require("validator");

const validateURL = (value, helpers) =>
  validator.isURL(value) ? value : helpers.error("string.uri");

const validateCardBody = celebrate({
  body: Joi.object({
    name: Joi.string().required().min(2).max(30).messages({
      "string.min": 'The minimum length of the "name" field is 2',
      "string.max": 'The maximum length of the "name" field is 30',
      "string.empty": 'The "name" field must be filled in',
    }),
    weather: Joi.string().required().valid("hot", "warm", "cold").messages({
      "any.only": 'The "weather" field must be one of: hot, warm, cold',
      "string.empty": 'The "weather" field must be filled in',
    }),
    imageUrl: Joi.string().required().custom(validateURL).messages({
      "string.empty": 'The "imageUrl" field must be filled in',
      "string.uri": 'the "imageUrl" field must be a valid url',
    }),
  }).required(),
});

const profileFields = {
  name: Joi.string().min(2).max(30).messages({
    "string.min": 'The minimum length of the "name" field is 2',
    "string.max": 'The maximum length of the "name" field is 30',
  }),
  avatar: Joi.string().custom(validateURL).messages({
    "string.empty": 'The "avatar" field must be filled in',
    "string.uri": 'the "avatar" field must be a valid url',
  }),
};

const validateProfileBody = celebrate({
  body: Joi.object(profileFields).min(1).required(),
});

const validateUserBody = celebrate({
  body: Joi.object({
    name: profileFields.name.required(),
    avatar: profileFields.avatar.required(),
    email: Joi.string().required().email().messages({
      "string.empty": 'The "email" field must be filled in',
      "string.email": 'The "email" field must be a valid email',
    }),
    password: Joi.string().required().messages({
      "string.empty": 'The "password" field must be filled in',
    }),
  }).required(),
});

const validateLogin = celebrate({
  body: Joi.object({
    email: Joi.string().required().email().messages({
      "string.empty": 'The "email" field must be filled in',
      "string.email": 'The "email" field must be a valid email',
    }),
    password: Joi.string().required().messages({
      "string.empty": 'The "password" field must be filled in',
    }),
  }).required(),
});

const validateId = celebrate({
  params: Joi.object().keys({
    itemId: Joi.string().hex().length(24),
    userId: Joi.string().hex().length(24),
  }),
});

module.exports = {
  validateURL,
  validateCardBody,
  validateUserBody,
  validateProfileBody,
  validateLogin,
  validateId,
};
