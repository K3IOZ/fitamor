const waterMessages = [
  "Amor, bebe água por favor 💕 Amo-te muito!",
  "Sarita linda, já bebeste água? Faz isso por mim 🥺",
  "Princesa, um golinho de água? O teu corpo agradece 💧",
  "Meu amor, pausa para água! Estou a torcer por ti 💪",
  "Amor, 1L de água é fácil! Tu consegues 💖",
  "Sara, a tua app favorita a lembrar-te: bebeste água? 🥺💕",
  "Olá princesa! Um copinho de água para continuar perfeita 💧✨",
  "Amor da minha vida, não te esqueças de beber água 💗",
  "Sara Sarita 💕 Hora de beber água! Eu creio em ti!",
  "O teu corpo merece água, minha amor 💧 O teu corpo merece o melhor!",
  "Minha namorada favorita 💕 Bebe uma gotinha de água por mim?",
  "Seis letras: Á-G-U-A. Uma ação: BEBE! 💧 Eu acredito em ti!",
  "Querida Sara, a água é vida e tu és a minha vida 💕",
  "Amor, tu és capaz de coisas incríveis! Agora bebe uma água 💪💕",
  "Hei, tu! Sim tu! Bebe uma água linda! 🥺💖",
  "Sara + Água = Amor 💧 Eu e o teu corpo agradecemos!",
  "Promete-me que bebes água? Eu prometo que te amo para sempre 💕",
  "Cá entre nós... já bebeste água hoje? Eu só quero o teu bem 💧",
  "Obrigado por tentares ser saudável, Sara. Tenho tanto orgulho em ti 💕",
  "Beber água com o fit'amor é um ato de amor-próprio 💖 Tu mereces!"
];

export const getRandomMessage = () => {
  const index = Math.floor(Math.random() * waterMessages.length);
  return waterMessages[index];
};

export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  
  return false;
};

export const sendNotification = (message) => {
  if (Notification.permission === 'granted') {
    new Notification('fit\'amor', {
      body: message,
      icon: '/logo192.png',
      badge: '/logo192.png',
      tag: 'water-reminder'
    });
  }
};

let notificationInterval = null;

export const startWaterReminders = () => {
  if (notificationInterval) return;
  
  const checkAndNotify = () => {
    const hour = new Date().getHours();
    if (hour >= 9 && hour < 22) {
      const message = getRandomMessage();
      sendNotification(message);
    }
  };
  
  // Check every 2 hours (7200000 ms)
  notificationInterval = setInterval(checkAndNotify, 7200000);
  
  // Also check immediately on start
  checkAndNotify();
};

export const stopWaterReminders = () => {
  if (notificationInterval) {
    clearInterval(notificationInterval);
    notificationInterval = null;
  }
};

export const isNotificationSupported = () => {
  return 'Notification' in window;
};
