import Recommendation from '../models/Recommendation.js';
import { generateRecommendations } from '../services/aiRecommendationService.js';

export const getRecommendations = async (req, res, next) => {
  try {
    let recommendations = await Recommendation.find({ userId: req.user._id, status: 'pending' });
    if (recommendations.length === 0) {
      recommendations = await generateRecommendations(req.user._id);
    }
    res.json(recommendations);
  } catch (error) {
    next(error);
  }
};

export const dismissRecommendation = async (req, res, next) => {
  try {
    const rec = await Recommendation.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { status: 'dismissed' },
      { new: true }
    );
    if (!rec) return res.status(404).json({ message: 'Recommendation not found' });
    res.json(rec);
  } catch (error) {
    next(error);
  }
};