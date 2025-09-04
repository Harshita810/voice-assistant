const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const synth = window.speechSynthesis;

const micBtn = document.getElementById("micBtn");
const micLabel = document.getElementById("micLabel");
const statusEl = document.getElementById("status");
const transcriptEl = document.getElementById("transcript");
const responseEl = document.getElementById("response");
const clearBtn = document.getElementById("clearBtn");
const chips = document.getElementById("chips");

let recognition;
let listening = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;

  recognition.onstart = () => {
    listening = true;
    micLabel.textContent = "Listening...";
    statusEl.textContent = "Status: Listening...";
  };

  recognition.onend = () => {
    listening = false;
    micLabel.textContent = "Start";
    statusEl.textContent = "Status: Idle";
  };

  recognition.onresult = async (event) => {
    const text = event.results[0][0].transcript;
    transcriptEl.innerHTML = "<strong>You:</strong> " + text;

    // send text to backend
    const reply = await fetch("/api/respond", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    }).then(r => r.json());

    responseEl.textContent = reply.answer;
    speak(reply.answer);
  };
}

micBtn.addEventListener("click", () => {
  if (!recognition) return;
  if (!listening) recognition.start();
  else recognition.stop();
});

clearBtn.addEventListener("click", () => {
  transcriptEl.innerHTML = "Click <strong>Mic</strong> and speak.";
  responseEl.textContent = "";
});

chips.addEventListener("click", async (e) => {
  if (e.target.classList.contains("chip")) {
    const text = e.target.textContent;
    transcriptEl.innerHTML = "<strong>You:</strong> " + text;

    const reply = await fetch("/api/respond", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    }).then(r => r.json());

    responseEl.textContent = reply.answer;
    speak(reply.answer);
  }
});

function speak(text) {
  if (!synth) return;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  synth.speak(utter);
}