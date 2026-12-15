import rateLimit from 'express-rate-limit';

const rateLimiter = rateLimit({
    windowMs: 15*60*1000,
    max: 1000,
    standardHeaders:true,
    legacyHeaders:false,
    message:{
        success:false,
        message: "Too many request on server 429 Bad request"
    }
});

export default rateLimiter;