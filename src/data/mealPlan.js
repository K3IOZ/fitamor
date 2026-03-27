export const goldenRules = [
  { icon: '🥩', text: 'Proteína primeiro em cada refeição' },
  { icon: '🚫', text: 'Não beber durante refeições (esperar 30 min antes e depois)' },
  { icon: '😌', text: 'Mastigar muito bem' },
  { icon: '💧', text: 'Mínimo 1,5L de água por dia' },
  { icon: '🍽️', text: 'Porções pequenas (150-200ml volume)' }
];

export const mealPlan = {
  segunda: {
    name: 'Segunda-feira',
    meals: [
      {
        time: '7h30',
        name: 'Pequeno-almoço',
        items: ['2 ovos mexidos com espinafres', '1 fatia pão centeio', 'Chá ou café sem açúcar'],
        emoji: '🍳'
      },
      {
        time: '10h30',
        name: 'Lanche da Manhã',
        items: ['30g queijo flamengo', '4 bolachas de arroz', '1 fatia fiambre peru'],
        emoji: '🧀'
      },
      {
        time: '13h',
        name: 'Almoço',
        items: ['120g frango grelhado com ervas', '3 col. arroz integral', 'Brócolos com azeite e alho'],
        emoji: '🍗'
      },
      {
        time: '16h30',
        name: 'Lanche da Tarde',
        items: ['20g amêndoas ou nozes', '1 fatia queijo fresco'],
        emoji: '🥜'
      },
      {
        time: '19h30',
        name: 'Jantar',
        items: ['Sopa de legumes (sem massa)', '120g salmão grelhado com limão', 'Salada de rúcula com tomate cherry'],
        emoji: '🐟'
      }
    ],
    tip: 'Bebe um copo de água morna com limão antes do pequeno-almoço.'
  },
  terca: {
    name: 'Terça-feira',
    meals: [
      {
        time: '7h30',
        name: 'Pequeno-almoço',
        items: ['Omelete de 2 ovos com cogumelos e queijo ralado', 'Café com leite meio-gordo sem açúcar'],
        emoji: '🍳'
      },
      {
        time: '10h30',
        name: 'Lanche da Manhã',
        items: ['Requeijão (4 col. sopa) com canela', '½ maçã pequena'],
        emoji: '🍎'
      },
      {
        time: '13h',
        name: 'Almoço',
        items: ['120g bacalhau cozido com grão (porção pequena)', '1 ovo cozido', 'Couve-flor com azeite e salsa'],
        emoji: '🐟'
      },
      {
        time: '16h30',
        name: 'Lanche da Tarde',
        items: ['2 ovos cozidos com sal, pimenta e azeite'],
        emoji: '🥚'
      },
      {
        time: '19h30',
        name: 'Jantar',
        items: ['Sopa de feijão-verde', '120g peru no forno com ervas', 'Espinafres salteados com alho'],
        emoji: '🦃'
      }
    ],
    tip: 'Come sentada, sem distrações. Ajuda a sentir a saciedade a tempo.'
  },
  quarta: {
    name: 'Quarta-feira',
    meals: [
      {
        time: '7h30',
        name: 'Pequeno-almoço',
        items: ['Porridge de aveia (3 col.) com leite meio-gordo', 'Sementes de chia e canela', 'Café ou chá'],
        emoji: '🥣'
      },
      {
        time: '10h30',
        name: 'Lanche da Manhã',
        items: ['2 fatias fiambre peru ou frango', '1 palito queijo', '3 bolachas arroz'],
        emoji: '🥩'
      },
      {
        time: '13h',
        name: 'Almoço',
        items: ['120g frango desfiado com molho de tomate natural', 'Quinoa (3 col. sopa)', 'Cenoura e ervilhas cozidas'],
        emoji: '🍗'
      },
      {
        time: '16h30',
        name: 'Lanche da Tarde',
        items: ['20g cajus ou amêndoas', '1 quadrado chocolate negro +70%'],
        emoji: '🍫'
      },
      {
        time: '19h30',
        name: 'Jantar',
        items: ['Sopa de alho-francês e curgete', 'Omelete 2 ovos com tomate e queijo fresco', 'Salada pepino e cenoura ralada'],
        emoji: '🥗'
      }
    ],
    tip: 'Ótimo dia para uma caminhada de 30 minutos!'
  },
  quinta: {
    name: 'Quinta-feira',
    meals: [
      {
        time: '7h30',
        name: 'Pequeno-almoço',
        items: ['2 ovos estrelados (em azeite) com espargos', '1 fatia pão centeio torrado', 'Chá de gengibre ou café'],
        emoji: '🍳'
      },
      {
        time: '10h30',
        name: 'Lanche da Manhã',
        items: ['Requeijão (4 col.) com fio de mel e nozes picadas', '½ pera pequena (opcional)'],
        emoji: '🍯'
      },
      {
        time: '13h',
        name: 'Almoço',
        items: ['120g peixe-espada grelhado com limão e salsa', 'Arroz de legumes (3 col.)', 'Brócolos com azeite'],
        emoji: '🐟'
      },
      {
        time: '16h30',
        name: 'Lanche da Tarde',
        items: ['30g mozzarella', '4-5 tomates cherry', 'Azeite e oregãos'],
        emoji: '🧀'
      },
      {
        time: '19h30',
        name: 'Jantar',
        items: ['Sopa de cenoura e gengibre', '120g peito frango no forno com limão e alho', 'Feijão-verde salteado'],
        emoji: '🍗'
      }
    ],
    tip: 'Infusões de camomila à noite ajudam na digestão e no sono.'
  },
  sexta: {
    name: 'Sexta-feira',
    meals: [
      {
        time: '7h30',
        name: 'Pequeno-almoço',
        items: ['Tostas de pão centeio com queijo fresco e tomate', '1 ovo cozido', 'Café ou chá'],
        emoji: '🍞'
      },
      {
        time: '10h30',
        name: 'Lanche da Manhã',
        items: ['20g pistáchos ou amêndoas', '1 fatia queijo flamengo'],
        emoji: '🥜'
      },
      {
        time: '13h',
        name: 'Almoço',
        items: ['100g carne vaca magra grelhada (ou bife atum fresco)', '2 batatinhas com salsa', 'Alface, rúcula e pepino com limão'],
        emoji: '🥩'
      },
      {
        time: '16h30',
        name: 'Lanche da Tarde',
        items: ['1 queijo fresco pequeno', 'Morangos ou mirtilos'],
        emoji: '🫐'
      },
      {
        time: '19h30',
        name: 'Jantar',
        items: ['Sopa de legumes variados', '120g dourada no forno com curgete, tomate e alho', 'Salada de rúcula'],
        emoji: '🐟'
      }
    ],
    tip: 'Se jantares fora, escolhe sempre proteína como prato principal e pede molhos à parte.'
  },
  sabado: {
    name: 'Sábado',
    meals: [
      {
        time: '8h30',
        name: 'Pequeno-almoço',
        items: ['Panquecas de aveia e ovo (2 ovos + 3 col. aveia + canela)', 'Mirtilos por cima', 'Café ou chá'],
        emoji: '🥞'
      },
      {
        time: '11h',
        name: 'Lanche da Manhã',
        items: ['Palitos de cenoura e pepino', 'Hummus (2 col. sopa)', '1 fatia queijo fresco'],
        emoji: '🥕'
      },
      {
        time: '13h30',
        name: 'Almoço',
        items: ['120g frango assado (sem pele)', '2 batatinhas', 'Salada de tomate, cebola roxa e coentros com azeite'],
        emoji: '🍗'
      },
      {
        time: '17h',
        name: 'Lanche da Tarde',
        items: ['20g nozes', '1-2 quadrados chocolate negro +70%', 'Chá de frutas'],
        emoji: '🍫'
      },
      {
        time: '20h',
        name: 'Jantar',
        items: ['Sopa cremosa de abóbora e cenoura (sem natas)', 'Omelete de queijo e espinafres', '1 tosta centeio'],
        emoji: '🥣'
      }
    ],
    tip: 'Sábado é ideal para preparar marmitas — frango, ovos cozidos e legumes prontos poupam muito tempo durante a semana.'
  },
  domingo: {
    name: 'Domingo',
    meals: [
      {
        time: '9h',
        name: 'Pequeno-almoço',
        items: ['Ovos mexidos com salmão fumado (30g) e queijo fresco', '1 fatia pão centeio', 'Café ou sumo de laranja natural pequeno'],
        emoji: '🍳'
      },
      {
        time: '11h30',
        name: 'Lanche da Manhã',
        items: ['Requeijão (3 col.) com morangos frescos e sementes chia'],
        emoji: '🍓'
      },
      {
        time: '13h30',
        name: 'Almoço',
        items: ['Almôndegas de peru caseiras (120g) com molho de tomate natural', 'Massa integral (3 col.)', 'Salada verde'],
        emoji: '🧆'
      },
      {
        time: '17h',
        name: 'Lanche da Tarde',
        items: ['Manteiga de amendoim natural (1 col.) em 2 bolachas de arroz'],
        emoji: '🥜'
      },
      {
        time: '19h30',
        name: 'Jantar',
        items: ['Caldo verde (sem chouriço ou só um toque)', '100g atum ao natural com salada de feijão e cebola'],
        emoji: '🥣'
      }
    ],
    tip: 'Usa o domingo para planear a semana seguinte e fazer a lista de compras.'
  }
};

export const dayOrder = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
