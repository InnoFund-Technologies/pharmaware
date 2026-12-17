import {rateLimit} from 'express-rate-limit';

export default rateLimit({
   windowMs: 15 * 60 * 1000,
   limit: 5,
   standardHeaders: true,
   legacyHeaders: false,
   message: {
      error: 'Too many login attempts, please try again after 15 minutes'
   },
   skipSuccessfulRequests: true,
   // Counted per account and address, so one person's typos do not lock out a shared till
   keyGenerator: (req) => `${req.ip}|${String(req.body?.email).trim().toLowerCase()}`,
});
