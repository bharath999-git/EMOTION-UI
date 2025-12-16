const express = require("express");
const cors = require("cors");
const { detectEmotion } = require("./emotionEngine");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/* Health check */
app.get("/", (req, res) => {
  res.send("Emotion Detection Backend Running");
});

/* Emotion detection endpoint */
app.get("/detect-emotion", (req, res) => {
  const result = detectEmotion();

  // Confidence threshold (important!)
  if (result.confidence < 0.75) {
    return res.json({ emotion: "neutral" });
  }

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
