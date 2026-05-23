import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  month: { type: Number, required: true },
  year: { type: Number, required: true },
  predictedSpending: { type: Number, required: true },
  byCategory: { type: Map, of: Number },
});

export default mongoose.model('Prediction', predictionSchema);