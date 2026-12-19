import rateLimit from 'express-rate-limit';

const rateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.RATE_LIMIT_MAX) || 100000,
  skip: () => process.env.DISABLE_RATE_LIMIT === "true",
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many request on server 429 Bad request",
  },
});

export default rateLimiter;