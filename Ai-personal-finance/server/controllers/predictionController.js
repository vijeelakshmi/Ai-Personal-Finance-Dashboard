import Prediction from '../models/Prediction.js';
import { forecastNextMonths } from '../services/expenseForecastService.js';

export const getExpensePredictions = async (req, res, next) => {
  try {
    let prediction = await Prediction.findOne({ 
      userId: req.user._id, 
      month: new Date().getMonth() + 1, 
      year: new Date().getFullYear() 
    });
    if (!prediction) {
      const forecast = await forecastNextMonths(req.user._id, 5);
      prediction = await Prediction.create({
        userId: req.user._id,
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        predictedSpending: forecast.total,
        byCategory: forecast.byCategory,
      });
    }
    res.json(prediction);
  } catch (error) {
    next(error);
  }
};