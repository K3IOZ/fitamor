import React, { useState, useEffect } from 'react';
import { getDailyQuote } from '../utils/quotes';

const MotivationalTip = ({ tip }) => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    const loadQuote = async () => {
      try {
        const q = await getDailyQuote();
        if (mounted) {
          setQuote(q);
          setLoading(false);
        }
      } catch (error) {
        if (mounted) {
          setLoading(false);
        }
      }
    };
    
    loadQuote();
    
    return () => { mounted = false; };
  }, []);

  return (
    <div 
      className="card fade-in"
      style={{
        background: 'linear-gradient(135deg, #FDF2F8 0%, #FEF2F2 100%)',
        border: '2px solid #F472B6',
        textAlign: 'center'
      }}
    >
      {tip && (
        <>
          <span style={{ fontSize: '1.5rem' }}>💡</span>
          <p style={{
            fontSize: '0.95rem',
            color: '#4A3728',
            marginTop: '8px',
            fontFamily: 'Quicksand, sans-serif',
            lineHeight: '1.5',
            marginBottom: '0px'
          }}>
            {tip}
          </p>
        </>
      )}
      
      {tip && (quote || loading) && (
        <div style={{
          borderTop: '1px solid rgba(244, 114, 182, 0.2)',
          paddingTop: '12px',
          marginTop: '12px'
        }}>
          <span style={{ fontSize: '1.25rem' }}>✨</span>
        </div>
      )}
      
      {!tip && <span style={{ fontSize: '1.5rem' }}>✨</span>}
      
      {!loading && quote && (
        <div style={{ marginTop: tip ? '4px' : '8px' }}>
          <p style={{
            fontSize: '0.9rem',
            color: '#4A3728',
            fontFamily: 'Quicksand, sans-serif',
            lineHeight: '1.5',
            marginBottom: '4px',
            fontStyle: 'italic'
          }}>
            "{quote.text}"
          </p>
          <p style={{
            fontSize: '0.8rem',
            color: '#9B8B7D',
            fontFamily: 'Quicksand, sans-serif',
            marginTop: '4px'
          }}>
            — {quote.author}
          </p>
        </div>
      )}
      
      {loading && (
        <p style={{
          fontSize: '0.85rem',
          color: '#9B8B7D',
          fontFamily: 'Quicksand, sans-serif',
          marginTop: '8px'
        }}>
          A carregar inspiração...
        </p>
      )}
    </div>
  );
};

export default MotivationalTip;
