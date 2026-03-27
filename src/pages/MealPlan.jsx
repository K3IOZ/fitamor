import React, { useState } from 'react';
import MealCard from '../components/MealCard';
import MotivationalTip from '../components/MotivationalTip';
import { mealPlan, dayOrder } from '../data/mealPlan';

const MealPlan = () => {
  const todayIndex = new Date().getDay();
  const dayMap = ['', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
  const todayKey = dayMap[todayIndex];
  
  const [selectedDay, setSelectedDay] = useState(todayKey);
  const [completedMeals, setCompletedMeals] = useState({});
  
  const dayEmojis = {
    segunda: '🌙',
    terca: '🔥',
    quarta: '🌿',
    quinta: '💜',
    sexta: '✨',
    sabado: '☀️',
    domingo: '💕'
  };
  
  const toggleMeal = (dayKey, mealIndex) => {
    const key = `${dayKey}-${mealIndex}`;
    setCompletedMeals(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  
  const dayData = mealPlan[selectedDay];
  
  return (
    <div className="page fade-in">
      <h1 className="page-title">📋 Plano Alimentar</h1>
      <p className="page-subtitle">Sara, aqui tens o teu plano semanal</p>
      
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '16px',
        WebkitOverflowScrolling: 'touch'
      }}>
        {dayOrder.map((dayKey) => (
          <button
            key={dayKey}
            onClick={() => setSelectedDay(dayKey)}
            style={{
              background: selectedDay === dayKey 
                ? 'linear-gradient(135deg, #F472B6, #FB7185)' 
                : '#FDF2F8',
              color: selectedDay === dayKey ? 'white' : '#DB2777',
              border: 'none',
              borderRadius: '16px',
              padding: '10px 16px',
              fontSize: '0.8rem',
              fontFamily: 'Quicksand, sans-serif',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              minWidth: '70px',
              boxShadow: selectedDay === dayKey 
                ? '0 4px 12px rgba(244, 114, 182, 0.3)' 
                : 'none'
            }}
          >
            <span style={{ fontSize: '1.25rem' }}>{dayEmojis[dayKey]}</span>
            <span>{mealPlan[dayKey].name.split('-')[0].trim()}</span>
          </button>
        ))}
      </div>
      
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '20px',
        boxShadow: '0 4px 20px rgba(244, 114, 182, 0.15)',
        marginBottom: '16px'
      }}>
        <h2 style={{
          fontSize: '1.2rem',
          color: '#DB2777',
          textAlign: 'center',
          marginBottom: '16px',
          fontFamily: 'Nunito, sans-serif'
        }}>
          {dayData.name}
          {selectedDay === todayKey && (
            <span style={{
              marginLeft: '8px',
              fontSize: '0.8rem',
              background: '#D1FAE5',
              color: '#059669',
              padding: '2px 8px',
              borderRadius: '10px'
            }}>
              Hoje
            </span>
          )}
        </h2>
        
        {dayData.meals.map((meal, index) => (
          <MealCard
            key={index}
            meal={meal}
            isCompleted={completedMeals[`${selectedDay}-${index}`]}
            onToggle={() => toggleMeal(selectedDay, index)}
          />
        ))}
        
        <MotivationalTip tip={dayData.tip} />
      </div>
    </div>
  );
};

export default MealPlan;
