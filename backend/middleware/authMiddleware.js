import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/default.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const authMiddleware = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) throw new HttpError('Unauthorized', 401);

  let payload;
  try {
    payload = jwt.verify(token, jwtConfig.secret);
  } catch {
    throw new HttpError('Invalid token', 401);
  }

  const user = await User.findById(payload.userId).select('name email role contributionUnits isVerified');
  if (!user) throw new HttpError('Unauthorized', 401);

  req.user = user;
  next();
});


