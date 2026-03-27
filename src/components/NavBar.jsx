import React, { useState, useEffect } from 'react';
import { storage } from '../utils/storage';

const NavBar = ({ currentPage, onNavigate }) => {
  const [shoppingCount, setShoppingCount] = useState(0);
  
  useEffect(() => {
    const list = storage.getShoppingList();
    if (list) {
      const unchecked = list.reduce((acc, cat) => {
        return acc + cat.items.filter(item => !item.checked).length;
      }, 0);
      setShoppingCount(unchecked);
    }
  }, []);
  
  const navItems = [
    { id: 'home', label: 'Início', emoji: '🏠' },
    { id: 'mealplan', label: 'Refeições', emoji: '🍽️' },
    { id: 'water', label: 'Água', emoji: '💧' },
    { id: 'shopping', label: 'Compras', emoji: '🛒', badge: shoppingCount > 0 ? shoppingCount : null }
  ];
  
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: 'white',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '8px 0',
      boxShadow: '0 -4px 20px rgba(244, 114, 182, 0.15)',
      borderTop: '2px solid #FDF2F8',
      zIndex: 100
    }}>
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavigate(item.id)}
          style={{
            background: currentPage === item.id ? '#FDF2F8' : 'transparent',
            border: 'none',
            borderRadius: '16px',
            padding: '8px 16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
            transition: 'all 0.2s',
            position: 'relative'
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span>
          <span style={{
            fontSize: '0.7rem',
            fontFamily: 'Quicksand, sans-serif',
            fontWeight: currentPage === item.id ? '700' : '600',
            color: currentPage === item.id ? '#DB2777' : '#9B8B7D'
          }}>
            {item.label}
          </span>
          {item.badge && (
            <span className="badge">{item.badge}</span>
          )}
          {currentPage === item.id && (
            <span style={{
              position: 'absolute',
              bottom: '-2px',
              width: '20px',
              height: '3px',
              background: 'linear-gradient(135deg, #F472B6, #FB7185)',
              borderRadius: '2px'
            }} />
          )}
        </button>
      ))}
    </nav>
  );
};

export default NavBar;
