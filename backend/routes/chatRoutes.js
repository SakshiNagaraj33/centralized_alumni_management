import express from 'express';
import { body } from 'express-validator';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { getConversation, sendMessage } from '../controllers/chatController.js';

const router = express.Router();

router.post(
  '/message',
  authMiddleware,
  [body('toUserId').isString().notEmpty(), body('message').isString().trim().notEmpty()],
  sendMessage
);

router.get('/with/:userId', authMiddleware, getConversation);

export default router;


