// Motivational quotes functionality

// Collection of motivational yoga quotes
const quotes = [
  {
    text: "Yoga is not about touching your toes, it's about what you learn on the way down.",
    author: "Judith Hanson Lasater"
  },
  {
    text: "Yoga is the journey of the self, through the self, to the self.",
    author: "The Bhagavad Gita"
  },
  {
    text: "The body benefits from movement, and the mind benefits from stillness.",
    author: "Sakyong Mipham"
  },
  {
    text: "Yoga is the perfect opportunity to be curious about who you are.",
    author: "Jason Crandell"
  },
  {
    text: "Yoga does not just change the way we see things, it transforms the person who sees.",
    author: "B.K.S. Iyengar"
  },
  {
    text: "The nature of yoga is to shine the light of awareness into the darkest corners of the body.",
    author: "Jason Crandell"
  },
  {
    text: "Yoga is not a work-out, it is a work-in.",
    author: "Rolf Gates"
  },
  {
    text: "Move your joints every day. You have to find your own tricks. Bury your mind deep in your heart, and watch the body move by itself.",
    author: "Sri Dharma Mittra"
  },
  {
    text: "Calming the mind is yoga. Not just standing on your head.",
    author: "Swami Satchidananda"
  },
  {
    text: "The very heart of yoga practice is 'abyhasa' – steady effort in the direction you want to go.",
    author: "Sally Kempton"
  },
  {
    text: "Inhale the future, exhale the past.",
    author: "Unknown"
  },
  {
    text: "Yoga begins with listening. When we listen, we are giving space to what is.",
    author: "Richard Freeman"
  }
];

/**
 * Display a random motivational quote
 */
export function displayDailyQuote() {
  const quoteElement = document.getElementById('daily-quote');
  const authorElement = document.getElementById('quote-author');
  
  if (quoteElement && authorElement) {
    // Get a random quote
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    
    // Add animation class
    quoteElement.classList.add('rotate-quote');
    authorElement.classList.add('rotate-quote');
    
    // Set quote text and author
    quoteElement.textContent = `"${randomQuote.text}"`;
    authorElement.textContent = `— ${randomQuote.author}`;
    
    // Remove animation class after animation completes
    setTimeout(() => {
      quoteElement.classList.remove('rotate-quote');
      authorElement.classList.remove('rotate-quote');
    }, 500);
  }
}

/**
 * Get a specific quote by index
 * @param {number} index - The index of the quote to retrieve
 * @returns {Object} The quote object with text and author
 */
export function getQuoteByIndex(index) {
  if (index >= 0 && index < quotes.length) {
    return quotes[index];
  }
  return quotes[0];
}

/**
 * Get a random quote excluding the current one
 * @param {number} currentIndex - The index to exclude
 * @returns {Object} A random quote object
 */
export function getRandomQuote(currentIndex) {
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * quotes.length);
  } while (newIndex === currentIndex && quotes.length > 1);
  
  return quotes[newIndex];
}