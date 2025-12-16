const title = document.getElementById("title");
const message = document.getElementById("message");
const webcam = document.getElementById("webcam");

/* Emotion → UI text mapping */
const emotionConfig = {
  happy: {
    title: "😊 Feeling Good!",
    message: "Keep going! You're doing great."
  },
  sad: {
    title: "💙 It's Okay",
    message: "Take your time. You're not alone."
  },
  focused: {
    title: "🎯 Stay Focused",
    message: "Minimal distractions. Maximum productivity."
  },
  stressed: {
    title: "🌿 Take a Breath",
    message: "Slow down. You're doing your best."
  }
};

/* Apply emotion to UI */
function setEmotion(emotion) {
  document.body.className = emotion;
  title.textContent = emotionConfig[emotion].title;
  message.textContent = emotionConfig[emotion].message;
}

/* Webcam access */
async function startWebcam() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    webcam.srcObject = stream;
  } catch (err) {
    console.error("Webcam access denied", err);
  }
}

/* Start */
startWebcam();
