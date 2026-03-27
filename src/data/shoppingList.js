// Mapeamento de ingredientes de refeição → nome do item na lista de compras
const ingredientMap = {
  'ovos': 'Ovos',
  'pao centeio': 'Pão de centeio',
  'pao': 'Pão de centeio',
  'queijo flamengo': 'Queijo flamengo',
  'fiambre peru': 'Peru fiambre',
  'fiambre': 'Peru fiambre',
  'frango': 'Frango peito',
  'arroz integral': 'Arroz integral',
  'brocolos': 'Brócolos',
  'azeite': 'Azeite',
  'alho': 'Alho',
  'amendoas': 'Amêndoas',
  'nozes': 'Nozes',
  'queijo fresco': 'Queijo fresco pasta mole',
  'salmao': 'Salmão',
  'rucula': 'Rúcula',
  'tomate cherry': 'Tomates cherry',
  'omelete': 'Ovos',
  'cogumelos': 'Cogumelos',
  'queijo ralado': 'Palito queijo / queijo ralado',
  'leite': 'Leite meio-gordo',
  'requeijao': 'Requeijão',
  'canela': 'Canela',
  'maca': 'Maçã',
  'bacalhau': 'Bacalhau',
  'grao': 'Grão',
  'couve-flor': 'Couve-flor',
  'salsa': 'Salsa',
  'peru': 'Peru peito',
  'espinafres': 'Espinafres',
  'aveia': 'Aveia',
  'chia': 'Sementes chia',
  'quinoa': 'Quinoa',
  'cenoura': 'Cenoura',
  'ervilhas': 'Ervilhas',
  'tomate': 'Tomate',
  'cajus': 'Cajus',
  'chocolate': 'Chocolate negro +70%',
  'alho-frances': 'Alho-francês',
  'curgete': 'Curgete',
  'pepino': 'Pepino',
  'espargos': 'Espargos',
  'peixe-espada': 'Peixe-espada',
  'mozzarella': 'Mozzarella',
  'tomates': 'Tomates cherry',
  'oregãos': 'Orégãos',
  'gengibre': 'Gengibre fresco',
  'camomila': 'Camomila',
  'bolachas arroz': 'Bolachas arroz',
  'pistachos': 'Pistáchos',
  'pera': 'Pera',
  'batatinhas': 'Batatinhas',
  'batata': 'Batatinhas',
  'morangos': 'Morangos',
  'mirtilos': 'Mirtilos',
  'limao': 'Limão',
  'hummus': 'Hummus',
  'manteiga amendoim': 'Manteiga amendoim natural',
  'massa': 'Massa integral',
  'atum': 'Atum ao natural',
  'caldo verde': 'Caldo verde',
  'feijao': 'Feijão-verde',
  'abobora': 'Abóbora',
  'cebola': 'Cebola roxa',
  'coentros': 'Coentros',
  'alface': 'Alface',
  'mel': 'Mel',
  'cha': 'Chá',
  'cha gengibre': 'Chá gengibre',
  'cha frutas': 'Chá frutas',
  'polvilho': 'Bolachas arroz',
  'tostas': 'Tostas centeio',
  'salmon': 'Salmão',
  'salmão fumado': 'Salmão',
};

export const formatSearchLink = (item) => {
  const query = encodeURIComponent(item.replace(/ \([^)]*\)/g, '').trim());
  return `https://www.continente.pt/pesquisa/?q=${query}&start=0&srule=Continente&pmin=0.01`;
};

export const getContinenteLink = (itemName) => {
  const cleanName = itemName
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\s*~[^,)]*/g, '')
    .replace(/\s*\d+\s*/g, ' ')
    .trim();
  const query = encodeURIComponent(cleanName);
  return `https://www.continente.pt/pesquisa/?q=${query}&start=0&srule=Continente&pmin=0.01`;
};

export const shoppingCategories = [
  {
    name: 'Talho',
    emoji: '🥩',
    items: [
      { name: 'Ovos (2 dezenas)', checked: false },
      { name: 'Frango peito (~500g)', checked: false },
      { name: 'Peru fiambre (1 embalagem)', checked: false },
      { name: 'Peru peito (~400g)', checked: false },
      { name: 'Carne vaca magra (~300g)', checked: false },
      { name: 'Almôndegas peru caseiras', checked: false }
    ]
  },
  {
    name: 'Peixaria',
    emoji: '🐟',
    items: [
      { name: 'Bacalhau lombo (~400g)', checked: false },
      { name: 'Salmão fiambre/postas (~400g)', checked: false },
      { name: 'Peixe-espada (4 postas)', checked: false },
      { name: 'Dourada (2 unidades)', checked: false },
      { name: 'Atum ao natural (2 latas)', checked: false }
    ]
  },
  {
    name: 'Lacticínios',
    emoji: '🧀',
    items: [
      { name: 'Queijo flamengo (1 peça)', checked: false },
      { name: 'Queijo fresco pasta mole (2 emb.)', checked: false },
      { name: 'Mozzarella (1 bola)', checked: false },
      { name: 'Requeijão (2 emb.)', checked: false },
      { name: 'Leite meio-gordo (1L)', checked: false },
      { name: 'Palito queijo / queijo ralado', checked: false }
    ]
  },
  {
    name: 'Mercearia',
    emoji: '🥫',
    items: [
      { name: 'Pão de centeio (1 pacote)', checked: false },
      { name: 'Aveia (1 paquete)', checked: false },
      { name: 'Arroz integral', checked: false },
      { name: 'Quinoa', checked: false },
      { name: 'Massa integral', checked: false },
      { name: 'Bolachas arroz (2 emb.)', checked: false },
      { name: 'Tostas centeio', checked: false },
      { name: 'Chocolate negro +70%', checked: false },
      { name: 'Hummus', checked: false },
      { name: 'Manteiga amendoim natural', checked: false },
      { name: 'Sementes chia', checked: false }
    ]
  },
  {
    name: 'Fruta e Legumes',
    emoji: '🍎',
    items: [
      { name: 'Espinafres', checked: false },
      { name: 'Brócolos', checked: false },
      { name: 'Cenoura (1 kg)', checked: false },
      { name: 'Couve-flor', checked: false },
      { name: 'Alho-francês', checked: false },
      { name: 'Curgete (2)', checked: false },
      { name: 'Tomate (1 kg)', checked: false },
      { name: 'Pepino (2)', checked: false },
      { name: 'Rúcula', checked: false },
      { name: 'Alface', checked: false },
      { name: 'Alho', checked: false },
      { name: 'Cebola roxa (2)', checked: false },
      { name: 'Coentros', checked: false },
      { name: 'Tomates cherry', checked: false },
      { name: 'Espargos', checked: false },
      { name: 'Cogumelos', checked: false },
      { name: 'Ervilhas', checked: false },
      { name: 'Feijão-verde', checked: false },
      { name: 'Abóbora', checked: false },
      { name: 'Batatinhas (~1.5 kg)', checked: false },
      { name: 'Maçã (1 kg)', checked: false },
      { name: 'Pera (4)', checked: false },
      { name: 'Morangos', checked: false },
      { name: 'Mirtilos', checked: false },
      { name: 'Limão (4)', checked: false }
    ]
  },
  {
    name: 'Extras',
    emoji: '🫒',
    items: [
      { name: 'Azeite', checked: false },
      { name: 'Amêndoas (200g)', checked: false },
      { name: 'Nozes (200g)', checked: false },
      { name: 'Cajus', checked: false },
      { name: 'Pistáchos', checked: false },
      { name: 'Canela', checked: false },
      { name: 'Salsa', checked: false },
      { name: 'Orégãos', checked: false },
      { name: 'Gengibre fresco', checked: false },
      { name: 'Camomila (chá)', checked: false },
      { name: 'Chá gengibre', checked: false },
      { name: 'Chá frutas', checked: false }
    ]
  }
];

// Obtém os nomes dos itens de compra necessários para uma lista de ingredientes
const getNeededItems = (mealIngredients) => {
  const needed = new Set();
  const text = mealIngredients.join(' ').toLowerCase();
  
  Object.entries(ingredientMap).forEach(([keyword, shoppingItem]) => {
    if (text.includes(keyword)) {
      needed.add(shoppingItem);
    }
  });
  
  return Array.from(needed);
};

// Gera lista "Por Dia" — items necessários para cada dia da semana
export const generateByDay = (mealPlan, dayOrder) => {
  return dayOrder.map(dayKey => {
    const day = mealPlan[dayKey];
    const allIngredients = day.meals.flatMap(m => m.items);
    const neededItems = getNeededItems(allIngredients);
    
    return {
      name: day.name,
      emoji: day.meals[0].emoji,
      items: neededItems.map(name => ({ name, checked: false }))
    };
  });
};

// Gera lista "Por Refeição" — items agrupados por tipo de refeição
export const generateByMeal = (mealPlan, dayOrder) => {
  const mealTypes = {
    'Pequeno-almoço': { emoji: '🍳', items: new Set() },
    'Lanche da Manhã': { emoji: '🧀', items: new Set() },
    'Almoço': { emoji: '🍽️', items: new Set() },
    'Lanche da Tarde': { emoji: '🥜', items: new Set() },
    'Jantar': { emoji: '🌙', items: new Set() }
  };
  
  dayOrder.forEach(dayKey => {
    const day = mealPlan[dayKey];
    day.meals.forEach(meal => {
      const mealType = meal.name;
      if (mealTypes[mealType]) {
        const needed = getNeededItems(meal.items);
        needed.forEach(item => mealTypes[mealType].items.add(item));
      }
    });
  });
  
  return Object.entries(mealTypes).map(([name, data]) => ({
    name,
    emoji: data.emoji,
    items: Array.from(data.items).sort().map(name => ({ name, checked: false }))
  }));
};
