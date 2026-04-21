import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { jwtConfig } from '../config/default.js';
import { User } from '../models/User.js';
import { HttpError } from '../utils/httpError.js';

export const registerUser = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) throw new HttpError('Email already registered', 409);

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashed,
    role,
    isVerified: true,
  });

  return user;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) throw new HttpError('Invalid credentials', 401);

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) throw new HttpError('Invalid credentials', 401);

  const token = jwt.sign({ userId: user._id }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      contributionUnits: user.contributionUnits,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
    },
  };
};


