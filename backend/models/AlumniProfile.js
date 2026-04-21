import mongoose from 'mongoose';

const alumniProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    cgpa: { type: Number, min: 0, max: 10 },
    skills: { type: [String], default: [] },
    company: { type: String, trim: true },
    jobRole: { type: String, trim: true },
    salary: { type: Number, min: 0 },
  },
  { timestamps: true }
);

export const AlumniProfile = mongoose.model('AlumniProfile', alumniProfileSchema);


