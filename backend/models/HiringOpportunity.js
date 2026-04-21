import mongoose from 'mongoose';

const hiringOpportunitySchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    company: { type: String, trim: true },
    location: { type: String, trim: true },
    stipendOrSalary: { type: String, trim: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    approvedByAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const HiringOpportunity = mongoose.model('HiringOpportunity', hiringOpportunitySchema);


