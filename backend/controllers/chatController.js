import { asyncHandler } from '../utils/asyncHandler.js';
import { ChatMessage } from '../models/ChatMessage.js';

export const sendMessage = asyncHandler(async (req, res) => {
  const { toUserId, message } = req.body;

  const doc = await ChatMessage.create({
    fromUserId: req.user._id,
    toUserId,
    message,
  });

  res.status(201).json({ message: 'Message sent', chat: doc });
});

export const getConversation = asyncHandler(async (req, res) => {
  const { userId } = req.params;
  const me = req.user._id;

  const msgs = await ChatMessage.find({
    $or: [
      { fromUserId: me, toUserId: userId },
      { fromUserId: userId, toUserId: me },
    ],
  })
    .sort({ createdAt: 1 })
    .limit(200);

  res.json({ messages: msgs });
});

