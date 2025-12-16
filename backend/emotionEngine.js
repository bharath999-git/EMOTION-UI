// This file will later contain ML logic

const emotions = ["happy", "sad", "focused", "stressed"];

function detectEmotion() {
  // Mock emotion detection
  const randomIndex = Math.floor(Math.random() * emotions.length);
  return {
    emotion: emotions[randomIndex],
    confidence: (Math.random() * 0.3 + 0.7).toFixed(2)
  };
}

module.exports = { detectEmotion };
