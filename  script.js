function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// CAMERA FUNCTION
let stream;

async function startCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        document.getElementById("camera").srcObject = stream;
    } catch (err) {
        alert("Camera access denied!");
    }
}

function stopCamera() {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
}

// VOICE ASSISTANT
function startVoice() {
    const status = document.getElementById("voiceStatus");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice recognition not supported in this browser");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";

    recognition.start();
    status.innerText = "Listening...";

    recognition.onresult = function(event) {
        const text = event.results[0][0].transcript.toLowerCase();
        status.innerText = "You said: " + text;

        if (text.includes("sofa")) {
            speak("Booking sofa for you.");
        } else if (text.includes("design")) {
            speak("Opening design studio.");
            scrollToSection("design");
        } else {
            speak("Sorry, I did not understand.");
        }
    };
}

function speak(message) {
    const speech = new SpeechSynthesisUtterance(message);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
}
