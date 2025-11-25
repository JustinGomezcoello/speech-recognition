window.SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (!window.SpeechRecognition) {
  alert("Lo siento, tu navegador no soporta reconocimiento de voz. Por favor usa Google Chrome.");
} else {
  const recognition = new SpeechRecognition();
  recognition.interimResults = true;
  recognition.lang = 'es-ES';

  let p = document.createElement('p');
  p.classList.add('transcript-line');
  const words = document.querySelector('.words');
  words.appendChild(p);

  recognition.addEventListener('result', e => {
    const transcript = Array.from(e.results)
      .map(result => result[0])
      .map(result => result.transcript)
      .join('');


    const poopScript = transcript.replace(/videojuegos/gi, '🎮');

    p.textContent = poopScript;

    if (e.results[0].isFinal) {
      p = document.createElement('p');
      p.classList.add('transcript-line');
      words.appendChild(p);

      // Scroll to bottom
      words.scrollTop = words.scrollHeight;

      // Log to console as requested
      console.log("Transcripción final:", poopScript);
      if (poopScript.toLowerCase().includes('videojuegos') || poopScript.includes('🎮')) {
        console.log("¡Se detectó la palabra mágica! 🎮");
      }
    }
  });

  recognition.addEventListener('end', () => recognition.start());

  recognition.start();
  console.log("Reconocimiento de voz iniciado. Habla ahora.");
}
