import {ErrorRequestHandler, NextFunction, Request, Response} from 'express';

export const errorHandler: ErrorRequestHandler = (err, req: Request, res: Response, next: NextFunction) => {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    message,
    statusCode,
    error: process.env.NODE_ENV === 'production' ? {} : err,
  });
};
