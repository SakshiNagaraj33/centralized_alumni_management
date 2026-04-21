import express from 'express';
import { body } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { upsertAlumniProfile, upsertStudentProfile } from '../controllers/profileController.js';

const router = express.Router();

router.put(
  '/alumni/profile',
  authMiddleware,
  roleMiddleware('alumni'),
  [
    body('cgpa').optional().isFloat({ min: 0, max: 10 }),
    body('skills').optional().isArray(),
    body('skills.*').optional().isString(),
    body('company').optional().isString(),
    body('jobRole').optional().isString(),
    body('salary').optional().isFloat({ min: 0 }),
  ],
  upsertAlumniProfile
);

router.put(
  '/student/profile',
  authMiddleware,
  roleMiddleware('student'),
  [
    body('cgpa').optional().isFloat({ min: 0, max: 10 }),
    body('skills').optional().isArray(),
    body('skills.*').optional().isString(),
    body('interests').optional().isArray(),
    body('interests.*').optional().isString(),
  ],
  upsertStudentProfile
);

export default router;


