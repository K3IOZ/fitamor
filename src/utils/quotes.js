// Fallback quotes for when API is unavailable
const fallbackQuotes = [
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { text: 'Everything you\'ve ever wanted is on the other side of fear.', author: 'George Addair' },
  { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { text: 'Don\'t watch the clock; do what it does. Keep going.', author: 'Sam Levenson' },
  { text: 'You are never too old to set another goal or to dream a new dream.', author: 'C.S. Lewis' },
  { text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb' },
  { text: 'Your body can stand almost anything. It\'s your mind that you have to convince.', author: 'Unknown' },
  { text: 'Take care of your body. It\'s the only place you have to live.', author: 'Jim Rohn' },
  { text: 'Health is not a destination, it\'s a way of living.', author: 'Unknown' },
  { text: 'Nourishing yourself in a way that honors your body is an act of self-love.', author: 'Unknown' },
  { text: 'Your health is an investment, not an expense.', author: 'Unknown' },
  { text: 'Be patient with yourself. Self-growth is tender; it\'s holy ground.', author: 'Stephen Covey' },
  { text: 'Progress, not perfection.', author: 'Unknown' },
  { text: 'You don\'t have to be great to start, but you have to start to be great.', author: 'Zig Ziglar' },
  { text: 'Success is the sum of small efforts, repeated day in and day out.', author: 'Robert Collier' },
  { text: 'The only person you are destined to become is the person you decide to be.', author: 'Ralph Waldo Emerson' },
  { text: 'What you do today can improve all your tomorrows.', author: 'Ralph Marston' },
  { text: 'Caring for your body is a form of self-respect.', author: 'Unknown' },
  { text: 'Love yourself enough to live a healthy lifestyle.', author: 'Unknown' },
  { text: 'A healthy outside starts from the inside.', author: 'Robert Urich' },
  { text: 'The greatest wealth is health.', author: 'Virgil' },
  { text: 'To keep the body in good health is a duty... otherwise we shall not be able to keep our mind strong and clear.', author: 'Buddha' },
  { text: 'Happiness is the highest form of health.', author: 'Dalai Lama' },
  { text: 'To enjoy the glow of good health, you must exercise.', author: 'Jewish Proverb' },
  { text: 'Food is the most primitive form of comfort.', author: 'Sheila Graham' },
  { text: 'Let food be thy medicine and medicine be thy food.', author: 'Hippocrates' },
  { text: 'An apple a day keeps the doctor away.', author: 'Proverb' },
  { text: 'Water is the driving force of all nature.', author: 'Leonardo da Vinci' },
  { text: 'When the student is ready, the teacher will appear.', author: 'Buddhist Proverb' },
  { text: 'The only limit to our realization of tomorrow will be our doubts of today.', author: 'Franklin D. Roosevelt' },
  { text: 'Do something today that your future self will thank you for.', author: 'Unknown' },
  { text: 'Small steps every day lead to big results.', author: 'Unknown' },
  { text: 'You are worth the love you give yourself.', author: 'Unknown' },
  { text: 'Be kind to yourself. You\'re doing the best you can.', author: 'Unknown' },
  { text: 'Every day is a fresh start.', author: 'Unknown' },
  { text: 'You are stronger than you think.', author: 'Unknown' },
  { text: 'Trust the process. Trust yourself.', author: 'Unknown' }
];

let cachedQuotes = null;
let cacheDate = null;

// Fetch quotes from API
const fetchQuotes = async () => {
  // Return cached quotes if already fetched today
  const today = new Date().toDateString();
  if (cachedQuotes && cacheDate === today && cachedQuotes.length > 0) {
    return cachedQuotes;
  }
  
  try {
    const response = await fetch('https://type.fit/api/quotes', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (response.ok) {
      const data = await response.json();
      // Filter out quotes without text
      cachedQuotes = data.filter(q => q.text && q.text.length > 10);
      cacheDate = today;
      return cachedQuotes;
    }
  } catch (error) {
    console.log('Could not fetch quotes, using fallback');
  }
  
  cachedQuotes = fallbackQuotes;
  cacheDate = today;
  return cachedQuotes;
};

// Get a quote for a specific date (deterministic - same quote all day)
export const getDailyQuote = async () => {
  const quotes = await fetchQuotes();
  const today = new Date();
  
  // Use date as seed for deterministic quote selection
  // Combine year, month, day into a number
  const dateNum = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  
  // Also cycle through different quotes for different times of day
  const hourOfDay = today.getHours();
  const timeOffset = hourOfDay; // Different quote if refreshed through the day (optional)
  
  // Use date-only seed for the main quote of the day
  const index = dateNum % quotes.length;
  
  const quote = quotes[index];
  
  return {
    text: quote.text,
    author: quote.author || 'Unknown'
  };
};

// Get a fresh quote (different from daily one, changes each call)
export const getFreshQuote = async () => {
  const quotes = await fetchQuotes();
  const now = new Date();
  
  // Use timestamp for variety when refreshing
  const seed = now.getTime();
  const index = seed % quotes.length;
  
  const quote = quotes[index];
  
  return {
    text: quote.text,
    author: quote.author || 'Unknown'
  };
};
