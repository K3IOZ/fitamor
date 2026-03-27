import React, { useState } from 'react';
import { goldenRules } from '../data/mealPlan';

const GoldenRules = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="card fade-in" style={{ borderTop: '4px solid #F472B6' }}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          padding: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.25rem' }}>⭐</span>
          <h3 style={{
            fontSize: '1rem',
            color: '#DB2777',
            margin: 0,
            fontFamily: 'Nunito, sans-serif'
          }}>
            Regras de Ouro
          </h3>
        </div>
        <span style={{
          fontSize: '1.25rem',
          transition: 'transform 0.2s',
          transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)'
        }}>
          {isExpanded ? '▲' : '▼'}
        </span>
      </button>
      
      {isExpanded && (
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: '16px 0 0 0'
        }}>
          {goldenRules.map((rule, index) => (
            <li 
              key={index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '10px 0',
                borderBottom: index < goldenRules.length - 1 ? '1px solid #FDF2F8' : 'none'
              }}
            >
              <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{rule.icon}</span>
              <span style={{
                fontSize: '0.9rem',
                color: '#4A3728',
                fontFamily: 'Quicksand, sans-serif',
                lineHeight: '1.4'
              }}>
                {rule.text}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GoldenRules;
