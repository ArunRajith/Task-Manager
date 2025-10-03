import Joi from "joi";

export const TaskSchema = Joi.object({
    title: Joi.string().min(3).max(3000).required(),
    description: Joi.string().max(500).optional(),
    status: Joi.string().valid('pending', 'in-progress', 'completed').default('pending')
})

export const validateCreateTask = (req, res, next) => {
  const { error, value } = TaskSchema.validate(req.body, { stripUnknown: true });

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  req.body = value; 
  next();
};

export const validateUpdateTask = (req, res, next) => {
  const updateSchema = TaskSchema.fork(["title", "description", "status"], field => field.optional());

  const { error, value } = updateSchema.validate(req.body, { stripUnknown: true });

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  req.body = value; 
  next();
};

//fork() lets you modify certain keys of an existing schema without rewriting the whole schema.