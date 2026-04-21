import express from 'express';
import { body } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { createContribution, getMyContributions } from '../controllers/contributionController.js';

const router = express.Router();

// Admin verifies (records) contributions
router.post(
  '/',
  authMiddleware,
  roleMiddleware('admin'),
  [
    body('alumniId').isString().notEmpty(),
    body('type').isIn(['resume_review', 'mock_interview', 'workshop']),
    body('unitsAwarded').isInt({ min: 1 }),
  ],
  createContribution
);

router.get('/me', authMiddleware, roleMiddleware('alumni'), getMyContributions);

export default router;


