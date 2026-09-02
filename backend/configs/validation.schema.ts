import * as Joi from 'joi';

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'staging', 'production', 'test')
    .default('development'),

  PORT: Joi.number().default(3000),

  DATABASE_URL: Joi.string().required(),
  DATABASE_SSL: Joi.boolean().default(false),

  JWT_SECRET: Joi.string()
    .min(32)
    .when('NODE_ENV', {
      is: 'production',
      then: Joi.string().required(),
      otherwise: Joi.string().default('dev-secret-not-for-production'),
    }),

  FRONTEND_URL: Joi.string().uri().required(),

});

// Фабрика валидации с разными правилами для разных окружений
export const getValidationSchema = (env: string) => {
  const base = {
    NODE_ENV: Joi.string().valid(
      'development',
      'staging',
      'production',
      'test',
    ),
    PORT: Joi.number().default(3000),
  };

  if (env === 'production') {
    return Joi.object({
      ...base,
      JWT_SECRET: Joi.string().min(32).required(),
      DATABASE_URL: Joi.string().required(),
      // Все переменные обязательны в продакшене
    });
  }

  return Joi.object({
    ...base,
    JWT_SECRET: Joi.string().default('dev-secret'),
    // В dev не все обязательны
  });
};
