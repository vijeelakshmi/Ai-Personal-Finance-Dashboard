import plaidClient from '../config/plaid.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

export const createLinkToken = async (req, res, next) => {
  try {
    const response = await plaidClient.linkTokenCreate({
      user: { client_user_id: req.user._id.toString() },
      client_name: 'AI Personal Finance Advisor',
      products: ['transactions'],
      country_codes: ['US'],
      language: 'en',
    });
    res.json({ link_token: response.data.link_token });
  } catch (error) {
    next(error);
  }
};

export const exchangePublicToken = async (req, res, next) => {
  try {
    const { public_token } = req.body;
    const response = await plaidClient.itemPublicTokenExchange({ public_token });
    const accessToken = response.data.access_token;
    const itemId = response.data.item_id;
    await User.findByIdAndUpdate(req.user._id, { plaidAccessToken: accessToken, plaidItemId: itemId });
    res.json({ message: 'Bank account linked successfully' });
  } catch (error) {
    next(error);
  }
};

export const syncTransactions = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.plaidAccessToken) {
      return res.status(400).json({ message: 'No bank linked' });
    }
    // Fetch recent transactions from Plaid (last 30 days)
    const now = new Date();
    const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));
    const response = await plaidClient.transactionsGet({
      access_token: user.plaidAccessToken,
      start_date: thirtyDaysAgo.toISOString().split('T')[0],
      end_date: new Date().toISOString().split('T')[0],
    });
    const plaidTransactions = response.data.transactions;
    // Convert to your Transaction model and save
    for (const pt of plaidTransactions) {
      await Transaction.findOneAndUpdate(
        { userId: user._id, description: pt.name, date: pt.date, amount: Math.abs(pt.amount) },
        {
          userId: user._id,
          amount: Math.abs(pt.amount),
          category: pt.category ? pt.category[0] : 'Uncategorized',
          description: pt.name,
          date: pt.date,
        },
        { upsert: true, new: true }
      );
    }
    res.json({ message: `Synced ${plaidTransactions.length} transactions` });
  } catch (error) {
    next(error);
  }
};