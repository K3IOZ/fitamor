const STORAGE_KEYS = {
  WATER_INTAKE: 'fitamor_water_intake',
  WATER_GOAL: 'fitamor_water_goal',
  SHOPPING_LIST: 'fitamor_shopping_list',
  NOTIFICATIONS_ENABLED: 'fitamor_notifications_enabled',
  LAST_WATER_RESET: 'fitamor_last_water_reset'
};

export const storage = {
  getWaterIntake: () => {
    const today = new Date().toDateString();
    const lastReset = localStorage.getItem(STORAGE_KEYS.LAST_WATER_RESET);
    
    if (lastReset !== today) {
      localStorage.setItem(STORAGE_KEYS.LAST_WATER_RESET, today);
      localStorage.setItem(STORAGE_KEYS.WATER_INTAKE, '0');
      return 0;
    }
    
    const intake = localStorage.getItem(STORAGE_KEYS.WATER_INTAKE);
    return intake ? parseInt(intake, 10) : 0;
  },
  
  setWaterIntake: (ml) => {
    localStorage.setItem(STORAGE_KEYS.WATER_INTAKE, ml.toString());
  },
  
  addWater: (ml) => {
    const current = storage.getWaterIntake();
    storage.setWaterIntake(current + ml);
    return current + ml;
  },
  
  getWaterGoal: () => {
    const goal = localStorage.getItem(STORAGE_KEYS.WATER_GOAL);
    return goal ? parseInt(goal, 10) : 1500;
  },
  
  setWaterGoal: (ml) => {
    localStorage.setItem(STORAGE_KEYS.WATER_GOAL, ml.toString());
  },
  
  getShoppingList: () => {
    const list = localStorage.getItem(STORAGE_KEYS.SHOPPING_LIST);
    return list ? JSON.parse(list) : null;
  },
  
  setShoppingList: (list) => {
    localStorage.setItem(STORAGE_KEYS.SHOPPING_LIST, JSON.stringify(list));
  },
  
  getNotificationsEnabled: () => {
    const enabled = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED);
    return enabled === 'true';
  },
  
  setNotificationsEnabled: (enabled) => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS_ENABLED, enabled.toString());
  }
};
