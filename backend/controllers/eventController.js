import { validationResult } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/httpError.js';
import { Event } from '../models/Event.js';

export const createEvent = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { title, description, date } = req.body;
  const event = await Event.create({
    title,
    description,
    date: new Date(date),
    hostedBy: req.user._id,
    approvedByAdmin: false,
  });

  res.status(201).json({ message: 'Event created (pending admin approval)', event });
});

export const listEvents = asyncHandler(async (req, res) => {
  const events = await Event.find()
    .populate('hostedBy', 'name email role')
    .populate('attendees', 'name email role')
    .sort({ date: 1 })
    .limit(100);
  res.json({ events });
});

export const registerForEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const event = await Event.findById(eventId);
  if (!event) throw new HttpError('Event not found', 404);

  if (!event.approvedByAdmin) throw new HttpError('Event not approved yet', 400);

  const userId = req.user._id;
  if (!event.attendees.some((id) => id.equals(userId))) {
    event.attendees.push(userId);
    await event.save();
  }

  res.json({ message: 'Registered for event', eventId });
});

export const approveEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const event = await Event.findById(eventId);
  if (!event) throw new HttpError('Event not found', 404);

  event.approvedByAdmin = true;
  await event.save();

  res.json({ message: 'Event approved', event });
});


