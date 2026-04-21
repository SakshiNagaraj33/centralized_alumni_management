import express from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/authController.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('name').isString().trim().notEmpty(),
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('role').isIn(['student', 'alumni', 'admin']),
  ],
  register
);

router.post('/login', [body('email').isString().trim().notEmpty(), body('password').isString().notEmpty()], login);

export default router;


