import express from 'express';
import { body } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleMiddleware } from '../middleware/roleMiddleware.js';
import { checkContributionAccess } from '../middleware/checkContributionAccess.js';
import { approveEvent, createEvent, listEvents, registerForEvent } from '../controllers/eventController.js';

const router = express.Router();

router.post(
  '/',
  authMiddleware,
  roleMiddleware('alumni'),
  checkContributionAccess(),
  [body('title').isString().trim().notEmpty(), body('description').isString().trim().notEmpty(), body('date').isISO8601()],
  createEvent
);

router.get('/', authMiddleware, listEvents);

// Student registers for event
router.post('/:eventId/register', authMiddleware, roleMiddleware('student'), registerForEvent);

// Admin approves event
router.patch('/:eventId/approve', authMiddleware, roleMiddleware('admin'), approveEvent);

export default router;


