import { validationResult } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/httpError.js';
import { Contribution } from '../models/Contribution.js';
import { User } from '../models/User.js';

export const createContribution = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { alumniId, type, unitsAwarded } = req.body;

  const alumni = await User.findById(alumniId);
  if (!alumni) throw new HttpError('Alumni not found', 404);
  if (alumni.role !== 'alumni') throw new HttpError('Target user is not alumni', 400);

  const contribution = await Contribution.create({ alumniId, type, unitsAwarded });

  alumni.contributionUnits = (alumni.contributionUnits || 0) + Number(unitsAwarded);
  await alumni.save();

  res.status(201).json({ message: 'Contribution recorded', contribution, alumniUnits: alumni.contributionUnits });
});

export const getMyContributions = asyncHandler(async (req, res) => {
  const contributions = await Contribution.find({ alumniId: req.user._id }).sort({ createdAt: -1 }).limit(100);
  res.json({ contributionUnits: req.user.contributionUnits || 0, contributions });
});


