/* =========================================================
   IP-SAKTI SAHAYAK
   MAIN JAVASCRIPT
   ========================================================= */


/* =========================================================
   1. DOM ELEMENTS
   ========================================================= */

const chatContainer = document.getElementById("chat-container");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const micBtn = document.getElementById("mic-btn");

const suggestionButtons =
  document.querySelectorAll(".suggestion");

const languageButtons =
  document.querySelectorAll(".lang-switcher button");


/* =========================================================
   2. APPLICATION STATE
   ========================================================= */

let currentLanguage = "en";
let isListening = false;
let recognition = null;


/* =========================================================
   3. LANGUAGE DATA
   ========================================================= */

const languageData = {
  en: {
    placeholder: "Ask anything about intellectual property...",
    welcome:
      "Hello! I am IP-SAKTI Sahayak. How can I help you with intellectual property today?",
    listening: "Listening...",
    micUnsupported:
      "Voice input is not supported by this browser."
  },

  hi: {
    placeholder: "बौद्धिक संपदा के बारे में कुछ भी पूछें...",
    welcome:
      "नमस्ते! मैं IP-SAKTI सहायक हूँ। मैं आपकी बौद्धिक संपदा से जुड़ी जानकारी में मदद कर सकता हूँ।",
    listening: "सुन रहा हूँ...",
    micUnsupported:
      "इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है।"
  },

  te: {
    placeholder: "మేధో సంపత్తి గురించి ఏదైనా అడగండి...",
    welcome:
      "నమస్కారం! నేను IP-SAKTI సహాయకుడిని. మేధో సంపత్తికి సంబంధించిన సమాచారంలో మీకు సహాయం చేస్తాను.",
    listening: "వింటున్నాను...",
    micUnsupported:
      "ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ అందుబాటులో లేదు."
  },

  ta: {
    placeholder: "அறிவுசார் சொத்து பற்றி எதையும் கேளுங்கள்...",
    welcome:
      "வணக்கம்! நான் IP-SAKTI உதவியாளர். அறிவுசார் சொத்து தொடர்பான தகவல்களில் உங்களுக்கு உதவுகிறேன்.",
    listening: "கேட்கிறேன்...",
    micUnsupported:
      "இந்த உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை."
  }
};


/* =========================================================
   4. INITIALIZATION
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  createParticles();
  initializeSpeechRecognition();
  updateLanguage();
  addWelcomeMessage();
});


/* =========================================================
   5. CREATE BACKGROUND PARTICLES
   ========================================================= */

function createParticles() {
  const container = document.querySelector(".particles");

  if (!container) {
    return;
  }

  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left =
      `${Math.random() * 100}%`;

    particle.style.animationDuration =
      `${8 + Math.random() * 15}s`;

    particle.style.animationDelay =
      `${Math.random() * 10}s`;

    const size =
      `${2 + Math.random() * 3}px`;

    particle.style.width = size;
    particle.style.height = size;

    container.appendChild(particle);
  }
}


/* =========================================================
   6. SEND MESSAGE
   ========================================================= */

async function sendMessage() {
  if (!userInput) {
    return;
  }

  const message = userInput.value.trim();

  if (!message) {
    return;
  }

  addMessage(message, "user");

  userInput.value = "";

  showTypingIndicator();

  const data = await askBackend(message);

  removeTypingIndicator();

  if (data && data.answer) {
    addMessage(
      data.answer,
      "ai",
      data.source || null
    );
  } else {
    addMessage(
      "Sorry, I could not process your request.",
      "ai"
    );
  }
}


/* =========================================================
   7. ENTER KEY
   ========================================================= */

if (userInput) {
  userInput.addEventListener("keydown", (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      sendMessage();
    }
  });
}


/* =========================================================
   8. SEND BUTTON
   ========================================================= */

if (sendBtn) {
  sendBtn.addEventListener(
    "click",
    sendMessage
  );
}


/* =========================================================
   9. ADD CHAT MESSAGE
   ========================================================= */

function addMessage(
  message,
  sender,
  source = null
) {
  if (!chatContainer) {
    return;
  }

  const bubble =
    document.createElement("div");

  bubble.classList.add("bubble");

  if (sender === "user") {
    bubble.classList.add("user-bubble");

    bubble.textContent = message;
  } else {
    bubble.classList.add("ai-bubble");

    bubble.innerHTML =
      formatAIResponse(message);

    if (source) {
      const sourceBox =
        document.createElement("div");

      sourceBox.className =
        "source-box";

      const strong =
        document.createElement("strong");

      strong.textContent = "Source: ";

      sourceBox.appendChild(strong);

      sourceBox.appendChild(
        document.createTextNode(source)
      );

      bubble.appendChild(sourceBox);
    }
  }

  chatContainer.appendChild(bubble);

  scrollChatToBottom();
}


/* =========================================================
   10. FORMAT AI RESPONSE
   ========================================================= */

function formatAIResponse(text) {
  if (!text) {
    return "";
  }

  return text
    .replace(
      /\*\*(.*?)\*\*/g,
      "<strong>$1</strong>"
    )
    .replace(
      /\n/g,
      "<br>"
    );
}


/* =========================================================
   11. SCROLL CHAT
   ========================================================= */

function scrollChatToBottom() {
  if (!chatContainer) {
    return;
  }

  chatContainer.scrollTop =
    chatContainer.scrollHeight;
}


/* =========================================================
   12. TYPING INDICATOR
   ========================================================= */

function showTypingIndicator() {
  if (!chatContainer) {
    return;
  }

  removeTypingIndicator();

  const typing =
    document.createElement("div");

  typing.id =
    "typing-indicator";

  typing.className =
    "bubble ai-bubble";

  typing.innerHTML = `
    <div class="typing">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;

  chatContainer.appendChild(typing);

  scrollChatToBottom();
}


function removeTypingIndicator() {
  const typing =
    document.getElementById(
      "typing-indicator"
    );

  if (typing) {
    typing.remove();
  }
}


/* =========================================================
   13. SUGGESTION BUTTONS
   ========================================================= */

suggestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!userInput) {
      return;
    }

    const question =
      button.textContent.trim();

    userInput.value = question;

    userInput.focus();

    sendMessage();
  });
});


/* =========================================================
   14. SPEECH RECOGNITION
   ========================================================= */

function initializeSpeechRecognition() {
  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    recognition = null;
    return;
  }

  recognition =
    new SpeechRecognition();

  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.lang =
    getSpeechLanguage(currentLanguage);

  recognition.onstart = () => {
    isListening = true;

    if (micBtn) {
      micBtn.classList.add("listening");

      micBtn.title =
        languageData[
          currentLanguage
        ].listening;
    }
  };

  recognition.onresult = (event) => {
    const transcript =
      event.results[0][0].transcript;

    if (userInput) {
      userInput.value = transcript;
      userInput.focus();
    }
  };

  recognition.onerror = (event) => {
    console.error(
      "Speech recognition error:",
      event.error
    );

    stopListening();
  };

  recognition.onend = () => {
    stopListening();
  };
}


/* =========================================================
   15. SPEECH LANGUAGE
   ========================================================= */

function getSpeechLanguage(language) {
  const languages = {
    en: "en-IN",
    hi: "hi-IN",
    te: "te-IN",
    ta: "ta-IN"
  };

  return languages[language] || "en-IN";
}


/* =========================================================
   16. MICROPHONE BUTTON
   ========================================================= */

if (micBtn) {
  micBtn.addEventListener("click", () => {
    if (!recognition) {
      alert(
        languageData[
          currentLanguage
        ].micUnsupported
      );

      return;
    }

    if (isListening) {
      recognition.stop();
    } else {
      recognition.lang =
        getSpeechLanguage(
          currentLanguage
        );

      try {
        recognition.start();
      } catch (error) {
        console.error(
          "Microphone error:",
          error
        );
      }
    }
  });
}


/* =========================================================
   17. STOP LISTENING
   ========================================================= */

function stopListening() {
  isListening = false;

  if (micBtn) {
    micBtn.classList.remove(
      "listening"
    );

    micBtn.title = "Voice input";
  }
}


/* =========================================================
   18. LANGUAGE SWITCHING
   ========================================================= */

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const language =
      button.dataset.lang ||
      button.getAttribute(
        "data-language"
      );

    if (!language) {
      return;
    }

    if (!languageData[language]) {
      return;
    }

    currentLanguage = language;

    languageButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    updateLanguage();
  });
});


/* =========================================================
   19. UPDATE LANGUAGE
   ========================================================= */

function updateLanguage() {
  const data =
    languageData[currentLanguage];

  if (!data) {
    return;
  }

  if (userInput) {
    userInput.placeholder =
      data.placeholder;
  }

  if (recognition) {
    recognition.lang =
      getSpeechLanguage(
        currentLanguage
      );
  }
}


/* =========================================================
   20. SMOOTH SCROLL
   ========================================================= */

document
  .querySelectorAll('a[href^="#"]')
  .forEach((link) => {
    link.addEventListener(
      "click",
      (event) => {
        const targetId =
          link.getAttribute("href");

        if (
          !targetId ||
          targetId === "#"
        ) {
          return;
        }

        const target =
          document.querySelector(
            targetId
          );

        if (!target) {
          return;
        }

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    );
  });


/* =========================================================
   21. VISIBILITY ANIMATION
   ========================================================= */

const animatedElements =
  document.querySelectorAll(
    ".feature-card, .trust-card, .section-title"
  );

if (
  "IntersectionObserver" in window
) {
  const observer =
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "animate-fadeInUp"
            );

            observer.unobserve(
              entry.target
            );
          }
        });
      },
      {
        threshold: 0.15
      }
    );

  animatedElements.forEach(
    (element) => {
      observer.observe(element);
    }
  );
}


/* =========================================================
   22. INITIAL WELCOME MESSAGE
   ========================================================= */

function addWelcomeMessage() {
  if (!chatContainer) {
    return;
  }

  if (
    chatContainer.children.length > 0
  ) {
    return;
  }

  const data =
    languageData[currentLanguage];

  addMessage(
    data.welcome,
    "ai"
  );
}


/* =========================================================
   23. BACKEND API
   ========================================================= */

async function askBackend(message) {
  try {
    const response =
      await fetch(
        "http://localhost:8000/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            message: message,
            language: currentLanguage
          })
        }
      );

    if (!response.ok) {
      throw new Error(
        `HTTP error: ${response.status}`
      );
    }

    const data =
      await response.json();

    return data;

  } catch (error) {
    console.error(
      "Backend error:",
      error
    );

    return {
      answer:
        "Unable to connect to the IP-SAKTI backend. Please make sure the FastAPI server is running.",
      source: null
    };
  }
}


/* =========================================================
   24. END OF SCRIPT
   ========================================================= */