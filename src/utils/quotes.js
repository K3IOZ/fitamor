// Fallback quotes (used when API fails)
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
  { text: 'Trust the process. Trust yourself.', author: 'Unknown' },
  { text: 'A journey of a thousand miles begins with a single step.', author: 'Lao Tzu' },
  { text: 'The best revenge is massive success.', author: 'Frank Sinatra' },
  { text: 'People who are crazy enough to think they can change the world, are the ones who do.', author: 'Rob Siltanen' },
  { text: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins' },
  { text: 'Your time is limited, don\'t waste it living someone else\'s life.', author: 'Steve Jobs' },
  { text: 'The mind is everything. What you think you become.', author: 'Buddha' },
  { text: 'Strive not to be a success, but rather to be of value.', author: 'Albert Einstein' },
  { text: 'I have not failed. I\'ve just found 10,000 ways that won\'t work.', author: 'Thomas Edison' },
  { text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese Proverb' },
  { text: 'Your positive action combined with negative thinking produces equal outcome.', author: 'Destin Gabor' },
  { text: 'Be the change that you wish to see in the world.', author: 'Mahatma Gandhi' },
  { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
  { text: 'The wound is the place where the Light enters you.', author: 'Rumi' },
  { text: 'Nothing is impossible, the word itself says "I\'m possible".', author: 'Audrey Hepburn' },
  { text: 'It always seems impossible until it\'s done.', author: 'Nelson Mandela' },
  { text: 'Don\'t be pushed around by the fears in your mind.', author: 'Unknown' },
  { text: 'You are enough just as you are.', author: 'Unknown' }
];

let cachedQuote = null;
let cacheDate = null;

// Fetch daily quote from ZenQuotes API (CORS enabled)
const fetchDailyQuote = async () => {
  try {
    // Use ZenQuotes "today" API - same quote for everyone on the same day
    const response = await fetch('https://zenquotes.io/api/today', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' }
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data && data[0]) {
        return {
          text: data[0].q,
          author: data[0].a || 'Unknown'
        };
      }
    }
  } catch (error) {
    console.log('ZenQuotes API failed, using fallback');
  }
  
  return null;
};

// Get the daily quote - deterministic based on date
export const getDailyQuote = async () => {
  const today = new Date().toDateString();
  
  // Return cached quote if same day
  if (cachedQuote && cacheDate === today) {
    return cachedQuote;
  }
  
  // Try API first
  const apiQuote = await fetchDailyQuote();
  
  if (apiQuote) {
    cachedQuote = apiQuote;
    cacheDate = today;
    return cachedQuote;
  }
  
  // Fallback: use date as seed for deterministic selection
  const todayDate = new Date();
  const dateNum = todayDate.getFullYear() * 10000 + 
                  (todayDate.getMonth() + 1) * 100 + 
                  todayDate.getDate();
  
  const index = dateNum % fallbackQuotes.length;
  cachedQuote = fallbackQuotes[index];
  cacheDate = today;
  
  return cachedQuote;
};
