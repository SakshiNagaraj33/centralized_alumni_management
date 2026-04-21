import { validationResult } from 'express-validator';
import { HttpError } from '../utils/httpError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { loginUser, registerUser } from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { name, email, password, role } = req.body;
  const user = await registerUser({ name, email, password, role });

  res.status(201).json({
    message: 'Registered successfully',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      contributionUnits: user.contributionUnits,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
    },
  });
});

export const login = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { email, password } = req.body;
  const result = await loginUser({ email, password });
  res.json(result);
});


