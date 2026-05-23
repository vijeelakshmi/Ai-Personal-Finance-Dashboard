import Transaction from '../models/Transaction.js';
import Recommendation from '../models/Recommendation.js';
import User from '../models/User.js';

// Rule-based AI recommendations
export const generateRecommendations = async (userId) => {
  const recommendations = [];
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const transactions = await Transaction.find({ userId, date: { $gte: firstDayOfMonth } });
  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const user = await User.findById(userId);

  // Rule 1: Dining out too much
  const diningOut = transactions.filter(t => t.category === 'Food & Dining').reduce((s, t) => s + t.amount, 0);
  if (diningOut > 300) {
    recommendations.push({
      userId,
      title: 'Cut Dining Out Expenses',
      description: `You spent $${diningOut} on restaurants this month. Reducing by 25% could save $${Math.round(diningOut * 0.25)} monthly.`,
      potentialSavings: diningOut * 0.25,
    });
  }

  // Rule 2: Savings rate
  if (user.monthlyIncome > 0) {
    const savingsRate = ((user.monthlyIncome - totalSpent) / user.monthlyIncome) * 100;
    if (savingsRate < 15) {
      recommendations.push({
        userId,
        title: 'Increase 401(k) Contribution',
        description: `Your current savings rate is ${savingsRate.toFixed(1)}%. Increasing by 2% could yield an additional $45,000 at retirement.`,
        potentialSavings: user.monthlyIncome * 0.02 * 12 * 30, // rough estimate
      });
    }
  }

  // Save to DB
  const saved = await Recommendation.insertMany(recommendations);
  return saved;
};