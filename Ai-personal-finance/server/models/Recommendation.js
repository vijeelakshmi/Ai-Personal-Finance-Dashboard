import mongoose from "mongoose";

const recommendationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  potentialSavings: { type: Number },
  status: { type: String, enum: ['pending', 'dismissed', 'applied'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Recommendation', recommendationSchema);