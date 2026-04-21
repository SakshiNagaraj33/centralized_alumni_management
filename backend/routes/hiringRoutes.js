import express from 'express';
import { body } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { checkContributionAccess } from '../middleware/checkContributionAccess.js';
import { approveHiring, createHiring, listHiring } from '../controllers/hiringController.js';

const router = express.Router();

// Alumni post hiring (contribution-gated)
router.post(
  '/',
  authMiddleware,
  roleMiddleware('alumni'),
  checkContributionAccess(),
  [
    body('title').isString().trim().notEmpty(),
    body('description').isString().trim().notEmpty(),
    body('company').optional().isString(),
    body('location').optional().isString(),
    body('stipendOrSalary').optional().isString(),
  ],
  createHiring
);

// Students see approved opportunities
router.get('/', authMiddleware, listHiring);

// Admin approves
router.patch('/:id/approve', authMiddleware, roleMiddleware('admin'), approveHiring);

export default router;


