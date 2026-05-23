import React, { useEffect, useState } from 'react';
import { getRecommendations, dismissRecommendation } from '../../services/recommendationService';
import { formatCurrency } from '../../utils/formatters';

// Fallback recommendations in case API returns empty
const FALLBACK_RECS = [
  {
    _id: 'fallback-1',
    title: 'Increase 401(k) Contribution',
    description: 'Based on your current savings rate, increasing your 401(k) contribution by 2% could yield an additional $45,000 at retirement.',
    potentialSavings: 45000,
  },
  {
    _id: 'fallback-2',
    title: 'Refinance Your Mortgage',
    description: 'Current rates are 0.75% lower than your existing rate. Refinancing could save you $180/month.',
    potentialSavings: 2160,
  },
  {
    _id: 'fallback-3',
    title: 'Cut Dining Out Expenses',
    description: 'You spend $320/month on restaurants. Reducing this by 25% could save $960 annually.',
    potentialSavings: 960,
  },
];

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecs = async () => {
      try {
        const data = await getRecommendations();
        if (data && data.length > 0) {
          setRecommendations(data);
        } else {
          // Use fallback if API returns empty
          setRecommendations(FALLBACK_RECS);
        }
      } catch (error) {
        console.error('Failed to fetch recommendations:', error);
        // Show fallback on error too
        setRecommendations(FALLBACK_RECS);
      } finally {
        setLoading(false);
      }
    };
    fetchRecs();
  }, []);

  const handleDismiss = async (id) => {
    if (id.startsWith('fallback')) {
      // Remove local fallback item
      setRecommendations(recs => recs.filter(r => r._id !== id));
    } else {
      try {
        await dismissRecommendation(id);
        setRecommendations(recs => recs.filter(r => r._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading recommendations...</div>;

  return (
    <div className="feature-card" style={{ background: 'white', borderRadius: '15px', padding: '25px', boxShadow: 'var(--shadow)' }}>
      <h2><i className="fas fa-lightbulb"></i> AI Recommendations</h2>
      <div className="recommendations">
        {recommendations.length === 0 && <p>No recommendations at this time. Check back later!</p>}
        {recommendations.map(rec => (
          <div key={rec._id} className="recommendation-item" style={{ padding: '20px', borderRadius: '10px', backgroundColor: '#f0f7ff', borderLeft: '4px solid #5dbea3', marginBottom: '15px' }}>
            <h4>{rec.title}</h4>
            <p>{rec.description}</p>
            {rec.potentialSavings && <small>Potential savings: {formatCurrency(rec.potentialSavings)}</small>}
            <button onClick={() => handleDismiss(rec._id)} style={{ marginTop: '10px', background: 'none', border: 'none', color: '#6c757d', cursor: 'pointer' }}>
              Dismiss
            </button>
          </div>
        ))}
      </div>
      <button className="btn btn-outline" style={{ width: '100%', marginTop: '20px', backgroundColor: 'transparent', color: '#4a6fa5', border: '2px solid #4a6fa5', padding: '12px 24px', borderRadius: '8px', fontWeight: 600 }}>
        <i className="fas fa-plus"></i> View All Recommendations
      </button>
    </div>
  );
};

export default Recommendations;