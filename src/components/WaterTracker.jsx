import React from 'react';

const WaterTracker = ({ current, goal, onAdd, onRemove }) => {
  const percentage = Math.min((current / goal) * 100, 100);
  
  const getMessage = () => {
    if (percentage >= 100) return '🎉 Objetivo atingido, Sara!';
    if (percentage >= 75) return '💖 Quase lá, amor!';
    if (percentage >= 50) return '💪 Metade do caminho!';
    if (percentage >= 25) return '💧 Vamos lá, Sara!';
    return '☀️ Começa o dia bem, Sara!';
  };
  
  const getDropColor = () => {
    if (percentage >= 100) return '#6EE7B7';
    if (percentage >= 50) return '#F472B6';
    return '#C4B5FD';
  };
  
  return (
    <div className="card fade-in">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#FDF2F8"
              strokeWidth="12"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={getDropColor()}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 3.39} 339`}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dasharray 0.5s ease' }}
            />
            <text
              x="60"
              y="55"
              textAnchor="middle"
              fontSize="24"
              fontWeight="700"
              fill="#4A3728"
              fontFamily="Nunito, sans-serif"
            >
              {current}
            </text>
            <text
              x="60"
              y="72"
              textAnchor="middle"
              fontSize="12"
              fill="#9B8B7D"
              fontFamily="Quicksand, sans-serif"
            >
              de {goal} ml
            </text>
          </svg>
          
          <span style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            fontSize: '1.5rem'
          }}>
            💧
          </span>
        </div>
        
        <p style={{
          fontSize: '1.1rem',
          color: '#DB2777',
          marginTop: '12px',
          fontFamily: 'Nunito, sans-serif',
          fontWeight: '600'
        }}>
          {getMessage()}
        </p>
        
        <p style={{
          fontSize: '0.85rem',
          color: '#9B8B7D',
          marginTop: '4px',
          fontFamily: 'Quicksand, sans-serif'
        }}>
          {percentage.toFixed(0)}% do objetivo diário
        </p>
      </div>
      
      <div style={{
        display: 'flex',
        gap: '8px',
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        {[100, 200, 250, 500].map((amount) => (
          <button
            key={amount}
            onClick={() => onAdd(amount)}
            className="btn"
            style={{
              background: 'linear-gradient(135deg, #6EE7B7, #34D399)',
              padding: '10px 16px',
              fontSize: '0.9rem'
            }}
          >
            +{amount}ml
          </button>
        ))}
      </div>
      
      {current > 0 && (
        <button
          onClick={onRemove}
          className="btn btn-secondary"
          style={{
            width: '100%',
            marginTop: '12px'
          }}
        >
          🔄 Resetar
        </button>
      )}
    </div>
  );
};

export default WaterTracker;
