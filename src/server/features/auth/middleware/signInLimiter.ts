import {rateLimit} from 'express-rate-limit';

export default rateLimit({
   windowMs: 15 * 60 * 1000,
   limit: 3,
   standardHeaders: true,
   legacyHeaders: false,
   message: {
      message: 'Too many login attempts, please try again after 15 minutes'
   },
   skipSuccessfulRequests: true,
});