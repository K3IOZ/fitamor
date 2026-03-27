import React from 'react';
import GoldenRules from '../components/GoldenRules';
import MotivationalTip from '../components/MotivationalTip';
import WaterTracker from '../components/WaterTracker';
import { storage } from '../utils/storage';
import { mealPlan, dayOrder } from '../data/mealPlan';

const motivationalPhrases = {
  segunda: 'Uma nova semana, uma nova oportunidade de cuidar de ti! 💖',
  terca: 'Cada dia é uma página nova no teu livro de saúde 📖',
  quarta: 'Já vais a meio da semana! O teu corpo agradece cada escolha certa 💪',
  quinta: 'Quase a chegar ao fim da semana! Continua assim, eu creio em ti 💕',
  sexta: 'Sexta-feira! Um dia para celebrar as tuas conquistas esta semana 🎉',
  sabado: 'O fim-de-semana é perfeito para preparar a semana que vem com calma 🍃',
  domingo: 'Um novo início está a chegar. Prepara-te com amor propio 💝'
};

const Home = ({ onNavigate }) => {
  const todayIndex = new Date().getDay();
  const dayMap = ['', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
  const todayKey = dayMap[todayIndex];
  
  const todayMeals = mealPlan[todayKey];
  const dailyPhrase = motivationalPhrases[todayKey] || 'Vamos juntas nesta jornada! 💕';
  
  const waterIntake = storage.getWaterIntake();
  const waterGoal = storage.getWaterGoal();
  
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };
  
  return (
    <div className="page fade-in">
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 style={{
          fontSize: '1.75rem',
          color: '#DB2777',
          fontFamily: 'Nunito, sans-serif',
          marginBottom: '4px'
        }}>
          {greeting()}, Sara! 💕
        </h1>
        <p style={{
          color: '#9B8B7D',
          fontFamily: 'Quicksand, sans-serif',
          fontSize: '0.9rem',
          fontStyle: 'italic'
        }}>
          {dailyPhrase}
        </p>
      </div>
      
      <div 
        onClick={() => onNavigate('water')}
        style={{ cursor: 'pointer' }}
      >
        <WaterTracker 
          current={waterIntake} 
          goal={waterGoal} 
          onAdd={() => {}}
          onRemove={() => {}}
        />
      </div>
      
      {todayMeals && (
        <div className="card" style={{ marginTop: '24px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px'
          }}>
            <h3 style={{
              fontSize: '1rem',
              color: '#DB2777',
              margin: 0,
              fontFamily: 'Nunito, sans-serif',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              🍽️ Refeições de Hoje
            </h3>
            <button
              onClick={() => onNavigate('mealplan')}
              style={{
                background: '#FDF2F8',
                border: 'none',
                padding: '6px 12px',
                borderRadius: '20px',
                fontSize: '0.75rem',
                color: '#DB2777',
                cursor: 'pointer',
                fontFamily: 'Quicksand, sans-serif',
                fontWeight: '600'
              }}
            >
              Ver todas →
            </button>
          </div>
          
          <p style={{
            fontSize: '0.95rem',
            color: '#4A3728',
            fontWeight: '600',
            marginBottom: '12px',
            fontFamily: 'Quicksand, sans-serif'
          }}>
            {todayMeals.name}
          </p>
          
          {todayMeals.meals.slice(0, 3).map((meal, index) => (
            <div 
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 0',
                borderBottom: index < 2 ? '1px solid #FDF2F8' : 'none'
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>{meal.emoji}</span>
              <div style={{ flex: 1 }}>
                <span style={{
                  fontSize: '0.8rem',
                  color: '#9B8B7D',
                  fontFamily: 'Quicksand, sans-serif'
                }}>
                  {meal.time}
                </span>
                <p style={{
                  fontSize: '0.85rem',
                  color: '#4A3728',
                  margin: 0,
                  fontFamily: 'Quicksand, sans-serif'
                }}>
                  {meal.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {todayMeals && <MotivationalTip tip={todayMeals.tip} />}
      
      <GoldenRules />
      
      <button
        onClick={() => onNavigate('shopping')}
        className="btn"
        style={{
          width: '100%',
          marginTop: '16px'
        }}
      >
        🛒 Ver Lista de Compras
      </button>
    </div>
  );
};

export default Home;
