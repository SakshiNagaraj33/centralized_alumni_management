import mongoose from 'mongoose';

const contributionSchema = new mongoose.Schema(
  {
    alumniId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: {
      type: String,
      enum: ['resume_review', 'mock_interview', 'workshop'],
      required: true,
    },
    unitsAwarded: { type: Number, required: true, min: 1 },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const Contribution = mongoose.model('Contribution', contributionSchema);


