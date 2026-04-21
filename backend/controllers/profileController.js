import { validationResult } from 'express-validator';
import { asyncHandler } from '../utils/asyncHandler.js';
import { HttpError } from '../utils/httpError.js';
import { AlumniProfile } from '../models/AlumniProfile.js';
import { StudentProfile } from '../models/StudentProfile.js';

export const upsertAlumniProfile = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { cgpa, skills, company, jobRole, salary } = req.body;
  const profile = await AlumniProfile.findOneAndUpdate(
    { userId: req.user._id },
    { $set: { cgpa, skills, company, jobRole, salary } },
    { new: true, upsert: true }
  );

  res.json({ message: 'Alumni profile updated', profile });
});

export const upsertStudentProfile = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) throw new HttpError('Validation failed', 400, errors.array());

  const { cgpa, skills, interests } = req.body;
  const profile = await StudentProfile.findOneAndUpdate(
    { userId: req.user._id },
    { $set: { cgpa, skills, interests } },
    { new: true, upsert: true }
  );

  res.json({ message: 'Student profile updated', profile });
});


