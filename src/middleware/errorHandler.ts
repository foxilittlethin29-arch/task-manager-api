import { Request, Response, NextFunction } from 'express';
import { AppError, ValidationError } from '../types';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof AppError) {
    if (err instanceof ValidationError) {
      res.status(err.statusCode).json({
        status: 'error',
        message: err.message,
        errors: err.errors,
      });
    } else {
      res.status(err.statusCode).json({
        status: 'error',
        message: err.message,
      });
    }
  } else if (err instanceof Error) {
    res.status(500).json({
      status: 'error',
      message: process.env.NODE_ENV === 'production' 
        ? 'Internal server error' 
        : err.message,
    });
  } else {
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
    });
  }
};