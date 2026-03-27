import React, { useState, useEffect } from 'react';
import WaterTracker from '../components/WaterTracker';
import { storage } from '../utils/storage';
import { 
  requestNotificationPermission, 
  sendNotification,
  getRandomMessage,
  startWaterReminders,
  stopWaterReminders,
  isNotificationSupported 
} from '../utils/notifications';

const WaterPage = () => {
  const [current, setCurrent] = useState(storage.getWaterIntake());
  const [goal] = useState(storage.getWaterGoal());
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    storage.getNotificationsEnabled()
  );
  const [notificationStatus, setNotificationStatus] = useState('');
  
  const handleAdd = (amount) => {
    const newAmount = storage.addWater(amount);
    setCurrent(newAmount);
    
    if (newAmount >= goal) {
      sendNotification('🎉 Sara, atingiste o teu objetivo de água hoje! 💕');
    }
  };
  
  const handleRemove = () => {
    storage.setWaterIntake(0);
    setCurrent(0);
  };
  
  const toggleNotifications = async () => {
    if (!isNotificationSupported()) {
      setNotificationStatus('Este browser não suporta notificações');
      return;
    }
    
    if (notificationsEnabled) {
      storage.setNotificationsEnabled(false);
      stopWaterReminders();
      setNotificationsEnabled(false);
      setNotificationStatus('Notificações desligadas');
    } else {
      const granted = await requestNotificationPermission();
      if (granted) {
        storage.setNotificationsEnabled(true);
        startWaterReminders();
        setNotificationsEnabled(true);
        setNotificationStatus('Notificações ligadas! 💕');
        sendNotification('Olá Sara! Vou lembrar-te de beber água 💧');
      } else {
        setNotificationStatus('Permissão de notificações negada');
      }
    }
  };
  
  useEffect(() => {
    if (notificationsEnabled && storage.getNotificationsEnabled()) {
      startWaterReminders();
    }
    return () => stopWaterReminders();
  }, []);
  
  return (
    <div className="page fade-in">
      <h1 className="page-title">💧 Controlador de Água</h1>
      <p className="page-subtitle">
        Sara, mantém-te hidratada! O teu objetivo é {goal}ml por dia
      </p>
      
      <WaterTracker 
        current={current} 
        goal={goal} 
        onAdd={handleAdd}
        onRemove={handleRemove}
      />
      
      <div className="card" style={{ marginTop: '24px' }}>
        <h3 style={{
          fontSize: '1rem',
          color: '#DB2777',
          marginBottom: '12px',
          fontFamily: 'Nunito, sans-serif',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          🔔 Notificações
        </h3>
        
        <p style={{
          fontSize: '0.85rem',
          color: '#9B8B7D',
          marginBottom: '16px',
          fontFamily: 'Quicksand, sans-serif'
        }}>
          Recebe lembretes de hora em hora para beber água
        </p>
        
        <button
          onClick={toggleNotifications}
          className="btn"
          style={{
            width: '100%',
            background: notificationsEnabled 
              ? 'linear-gradient(135deg, #6EE7B7, #34D399)' 
              : 'linear-gradient(135deg, #F472B6, #FB7185)'
          }}
        >
          {notificationsEnabled ? '✓ Notificações Ligadas' : '🔕 Ligar Notificações'}
        </button>
        
        {notificationStatus && (
          <p style={{
            fontSize: '0.85rem',
            color: '#DB2777',
            textAlign: 'center',
            marginTop: '12px',
            fontFamily: 'Quicksand, sans-serif'
          }}>
            {notificationStatus}
          </p>
        )}
      </div>
      
      <div className="card" style={{ marginTop: '16px' }}>
        <h3 style={{
          fontSize: '1rem',
          color: '#DB2777',
          marginBottom: '12px',
          fontFamily: 'Nunito, sans-serif'
        }}>
          💡 Dicas de Hidratação
        </h3>
        
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0
        }}>
          {[
            'Bebe um copo de água morna com limão ao pequeno-almoço',
            'Mantém uma garrafa de água sempre à mão',
            'Define alarmes para te lembrar de beber',
            'Bebe 30 minutos antes e depois das refeições'
          ].map((tip, index) => (
            <li 
              key={index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                padding: '8px 0',
                borderBottom: index < 3 ? '1px solid #FDF2F8' : 'none',
                fontSize: '0.85rem',
                color: '#4A3728',
                fontFamily: 'Quicksand, sans-serif'
              }}
            >
              <span>💧</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WaterPage;
