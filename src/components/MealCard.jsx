import React from 'react';

const MealCard = ({ meal, isCompleted, onToggle }) => {
  return (
    <div 
      className="card fade-in"
      style={{ 
        borderLeft: isCompleted ? '4px solid #6EE7B7' : '4px solid #F472B6',
        opacity: isCompleted ? 0.7 : 1
      }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.5rem' }}>{meal.emoji}</span>
          <div>
            <h3 style={{
              fontSize: '1rem',
              color: '#DB2777',
              margin: 0,
              fontFamily: 'Nunito, sans-serif'
            }}>
              {meal.name}
            </h3>
            <span style={{
              fontSize: '0.75rem',
              color: '#9B8B7D',
              fontFamily: 'Quicksand, sans-serif'
            }}>
              {meal.time}
            </span>
          </div>
        </div>
        
        <button
          onClick={onToggle}
          style={{
            background: isCompleted ? '#D1FAE5' : '#FDF2F8',
            border: 'none',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.2s',
            fontSize: '1rem'
          }}
        >
          {isCompleted ? '✓' : '○'}
        </button>
      </div>
      
      <ul style={{
        listStyle: 'none',
        padding: 0,
        margin: 0
      }}>
        {meal.items.map((item, index) => (
          <li 
            key={index}
            style={{
              fontSize: '0.9rem',
              color: '#4A3728',
              padding: '6px 0',
              paddingLeft: '16px',
              position: 'relative',
              fontFamily: 'Quicksand, sans-serif',
              textDecoration: isCompleted ? 'line-through' : 'none',
              opacity: isCompleted ? 0.6 : 1
            }}
          >
            <span style={{
              position: 'absolute',
              left: 0,
              color: '#F472B6'
            }}>
              •
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MealCard;
