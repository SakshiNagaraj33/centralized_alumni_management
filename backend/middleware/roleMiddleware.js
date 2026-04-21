import { HttpError } from '../utils/httpError.js';

export const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) return next(new HttpError('Unauthorized', 401));
    if (!allowedRoles.includes(req.user.role)) return next(new HttpError('Forbidden', 403));
    next();
  };
};


