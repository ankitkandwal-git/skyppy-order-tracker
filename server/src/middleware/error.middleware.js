import logger from '../config/logger.js';

const errorMiddleware = (err,req,res,next) =>{
    logger.error({
        method:req.method,
        url:req.originalUrl,
        error:err.message,
        stack:err.stack
    },
    "Unhandled error"
  );

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message:
      process.env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message,
  });
};

export default errorMiddleware;