import React from 'react';
import { getContinenteLink } from '../data/shoppingList';

const ShoppingItem = ({ item, onToggle }) => {
  return (
    <div 
      className="fade-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px',
        background: item.checked ? '#D1FAE5' : 'white',
        borderRadius: '12px',
        marginBottom: '8px',
        transition: 'all 0.2s',
        border: item.checked ? '2px solid #6EE7B7' : '2px solid transparent',
        boxShadow: item.checked ? 'none' : '0 2px 8px rgba(244, 114, 182, 0.1)'
      }}
    >
      <input
        type="checkbox"
        checked={item.checked}
        onChange={onToggle}
        style={{
          width: '24px',
          height: '24px',
          accentColor: '#6EE7B7',
          cursor: 'pointer',
          flexShrink: 0
        }}
      />
      
      <span style={{
        flex: 1,
        fontSize: '0.95rem',
        color: item.checked ? '#059669' : '#4A3728',
        textDecoration: item.checked ? 'line-through' : 'none',
        fontFamily: 'Quicksand, sans-serif',
        fontWeight: item.checked ? '400' : '500'
      }}>
        {item.name}
      </span>
      
      <a
        href={getContinenteLink(item.name)}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          background: '#FDF2F8',
          color: '#DB2777',
          padding: '6px 10px',
          borderRadius: '8px',
          fontSize: '0.75rem',
          textDecoration: 'none',
          fontFamily: 'Quicksand, sans-serif',
          fontWeight: '600',
          flexShrink: 0
        }}
        onClick={(e) => e.stopPropagation()}
      >
        🛒 Ver
      </a>
    </div>
  );
};

export default ShoppingItem;
