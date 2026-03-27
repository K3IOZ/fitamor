import React, { useState, useEffect } from 'react';
import ShoppingItem from '../components/ShoppingItem';
import { shoppingCategories, generateByDay, generateByMeal } from '../data/shoppingList';
import { mealPlan, dayOrder } from '../data/mealPlan';
import { storage } from '../utils/storage';

const ShoppingList = () => {
  const [viewMode, setViewMode] = useState('section'); // 'section' | 'day' | 'meal'
  const [categories, setCategories] = useState([]);
  const [expandedCategories, setExpandedCategories] = useState({});
  
  useEffect(() => {
    loadList();
  }, [viewMode]);
  
  const loadList = () => {
    const savedList = storage.getShoppingList();
    
    // Gerar lista conforme a vista selecionada
    let listData;
    if (viewMode === 'section') {
      listData = savedList && savedList[0]?.name === 'Talho' ? savedList : shoppingCategories;
    } else if (viewMode === 'day') {
      listData = generateByDay(mealPlan, dayOrder);
    } else if (viewMode === 'meal') {
      listData = generateByMeal(mealPlan, dayOrder);
    }
    
    // Se há estado guardado e é da mesma vista, usa o guardado
    if (savedList && savedList[0]?.name === listData[0]?.name) {
      setCategories(savedList);
    } else {
      setCategories(listData);
    }
    
    // Expandir todas as categorias
    const expanded = {};
    listData.forEach((_, index) => {
      expanded[index] = true;
    });
    setExpandedCategories(expanded);
  };
  
  const toggleCategory = (index) => {
    setExpandedCategories(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };
  
  const toggleItem = (catIndex, itemIndex) => {
    const newCategories = [...categories];
    newCategories[catIndex].items[itemIndex].checked = !newCategories[catIndex].items[itemIndex].checked;
    setCategories(newCategories);
    storage.setShoppingList(newCategories);
  };
  
  const resetList = () => {
    let listData;
    if (viewMode === 'section') {
      listData = shoppingCategories;
    } else if (viewMode === 'day') {
      listData = generateByDay(mealPlan, dayOrder);
    } else if (viewMode === 'meal') {
      listData = generateByMeal(mealPlan, dayOrder);
    }
    setCategories(listData);
    storage.setShoppingList(listData);
  };
  
  const getProgress = () => {
    if (categories.length === 0) return { total: 0, checked: 0, percentage: 0 };
    
    let total = 0;
    let checked = 0;
    
    categories.forEach(cat => {
      cat.items.forEach(item => {
        total++;
        if (item.checked) checked++;
      });
    });
    
    return {
      total,
      checked,
      percentage: total > 0 ? Math.round((checked / total) * 100) : 0
    };
  };
  
  const progress = getProgress();
  
  const getCategoryEmoji = (categoryName) => {
    // Emojis por defeito conforme o tipo de vista
    if (viewMode === 'day') return '📅';
    if (viewMode === 'meal') return '🍽️';
    
    const emojis = {
      'Talho': '🥩',
      'Peixaria': '🐟',
      'Lacticínios': '🧀',
      'Mercearia': '🥫',
      'Fruta e Legumes': '🍎',
      'Extras': '🫒'
    };
    return emojis[categoryName] || '📦';
  };
  
  const getViewTitle = () => {
    if (viewMode === 'section') return 'Por Secção';
    if (viewMode === 'day') return 'Por Dia';
    if (viewMode === 'meal') return 'Por Refeição';
    return '';
  };
  
  return (
    <div className="page fade-in">
      <h1 className="page-title">🛒 Lista de Compras</h1>
      <p className="page-subtitle">Sara, aqui está a tua lista do Continente</p>
      
      {/* Seletor de Vista */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '16px',
        flexWrap: 'wrap'
      }}>
        {[
          { key: 'section', label: '🏪 Por Secção' },
          { key: 'day', label: '📅 Por Dia' },
          { key: 'meal', label: '🍽️ Por Refeição' }
        ].map(option => (
          <button
            key={option.key}
            onClick={() => setViewMode(option.key)}
            style={{
              flex: 1,
              minWidth: '100px',
              padding: '10px 12px',
              borderRadius: '12px',
              border: '2px solid',
              borderColor: viewMode === option.key ? '#DB2777' : '#FDF2F8',
              background: viewMode === option.key ? 'linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)' : '#FFFFFF',
              color: viewMode === option.key ? '#DB2777' : '#9B8B7D',
              fontFamily: 'Quicksand, sans-serif',
              fontWeight: '600',
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
      
      {progress.total > 0 && (
        <div className="card" style={{
          background: progress.percentage === 100 
            ? 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)'
            : 'linear-gradient(135deg, #FDF2F8 0%, #FEF2F2 100%)',
          textAlign: 'center',
          border: progress.percentage === 100 
            ? '2px solid #6EE7B7' 
            : '2px solid #F472B6'
        }}>
          <p style={{
            fontSize: '0.9rem',
            color: progress.percentage === 100 ? '#059669' : '#DB2777',
            fontFamily: 'Quicksand, sans-serif',
            fontWeight: '600'
          }}>
            {progress.percentage === 100 
              ? '🎉 Lista completa, Sara! ' 
              : `${progress.checked} de ${progress.total} itens em "${getViewTitle()}"`}
          </p>
          <div style={{
            background: '#FDF2F8',
            borderRadius: '10px',
            height: '8px',
            marginTop: '8px',
            overflow: 'hidden'
          }}>
            <div style={{
              background: progress.percentage === 100 
                ? '#6EE7B7' 
                : 'linear-gradient(90deg, #F472B6, #FB7185)',
              width: `${progress.percentage}%`,
              height: '100%',
              borderRadius: '10px',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      )}
      
      <div style={{ marginTop: '16px' }}>
        {categories.map((category, catIndex) => (
          <div 
            key={catIndex}
            className="card fade-in"
            style={{ 
              marginBottom: '12px',
              padding: category.items.every(i => i.checked) ? '12px' : '20px'
            }}
          >
            <button
              onClick={() => toggleCategory(catIndex)}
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
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px' 
              }}>
                <span style={{ fontSize: '1.5rem' }}>
                  {getCategoryEmoji(category.name)}
                </span>
                <div style={{ textAlign: 'left' }}>
                  <h3 style={{
                    fontSize: '1rem',
                    color: '#DB2777',
                    margin: 0,
                    fontFamily: 'Nunito, sans-serif'
                  }}>
                    {category.name}
                  </h3>
                  <span style={{
                    fontSize: '0.75rem',
                    color: '#9B8B7D',
                    fontFamily: 'Quicksand, sans-serif'
                  }}>
                    {category.items.filter(i => i.checked).length}/{category.items.length} itens
                  </span>
                </div>
              </div>
              
              <span style={{
                fontSize: '1.25rem',
                transition: 'transform 0.2s',
                transform: expandedCategories[catIndex] ? 'rotate(180deg)' : 'rotate(0deg)',
                color: '#F472B6'
              }}>
                ▼
              </span>
            </button>
            
            {expandedCategories[catIndex] && (
              <div style={{ marginTop: '12px' }}>
                {category.items.map((item, itemIndex) => (
                  <ShoppingItem
                    key={itemIndex}
                    item={item}
                    onToggle={() => toggleItem(catIndex, itemIndex)}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <button
        onClick={resetList}
        className="btn btn-secondary"
        style={{
          width: '100%',
          marginTop: '16px'
        }}
      >
        🔄 Resetar Lista
      </button>
      
      <div className="card" style={{ marginTop: '16px', textAlign: 'center' }}>
        <p style={{
          fontSize: '0.85rem',
          color: '#9B8B7D',
          fontFamily: 'Quicksand, sans-serif'
        }}>
          💡 Clica em "Ver" para abrir o artigo no Continente
        </p>
      </div>
    </div>
  );
};

export default ShoppingList;
