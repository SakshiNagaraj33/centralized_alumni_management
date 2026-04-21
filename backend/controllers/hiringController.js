import { validationResult } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/httpError.js';
import { HiringOpportunity } from '../models/HiringOpportunity.js';

export const createHiring = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { title, description, company, location, stipendOrSalary } = req.body;
  const doc = await HiringOpportunity.create({
    title,
    description,
    company,
    location,
    stipendOrSalary,
    createdBy: req.user._id,
  });

  res.status(201).json({ message: 'Hiring opportunity created (pending admin approval)', hiring: doc });
});

export const listHiring = asyncHandler(async (req, res) => {
  const docs = await HiringOpportunity.find({ approvedByAdmin: true })
    .populate('createdBy', 'name email role')
    .sort({ createdAt: -1 })
    .limit(100);
  res.json({ hiring: docs });
});

export const approveHiring = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const doc = await HiringOpportunity.findById(id);
  if (!doc) throw new HttpError('Hiring opportunity not found', 404);

  doc.approvedByAdmin = true;
  await doc.save();
  res.json({ message: 'Hiring opportunity approved', hiring: doc });
});


