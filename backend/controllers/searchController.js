import { asyncHandler } from '../utils/asyncHandler.js';
import { AlumniProfile } from '../models/AlumniProfile.js';

export const searchAlumni = asyncHandler(async (req, res) => {
  const { skill, cgpa } = req.query;

  const query = {};
  if (skill) query.skills = { $in: [String(skill)] };
  if (cgpa) query.cgpa = { $gte: Number(cgpa) };

  const results = await AlumniProfile.find(query)
    .populate('userId', 'name email role contributionUnits')
    .sort({ cgpa: -1 })
    .limit(50);

  res.json({ results });
});


