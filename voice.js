(function() {
  const synth = window.speechSynthesis;
  function speak(text) {
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(text);
    const lang = (window.SalaheI18n && window.SalaheI18n.getLang && window.SalaheI18n.getLang()) || 'en';
    // Map UI lang to voice locale
    utter.lang = lang === 'hi' ? 'hi-IN' : (lang === 'kn' ? 'kn-IN' : 'en-IN');
    utter.rate = 1.0;
    utter.pitch = 1.0;
    synth.cancel();
    synth.speak(utter);
  }

  // Basic Web Speech API recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    const lang = (window.SalaheI18n && window.SalaheI18n.getLang && window.SalaheI18n.getLang()) || 'en';
    recognition.lang = lang === 'hi' ? 'hi-IN' : (lang === 'kn' ? 'kn-IN' : 'en-IN');
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
  }

  function startListening(onResult) {
    if (!recognition) {
      alert('Speech recognition not supported in this browser.');
      return;
    }
    const lang = (window.SalaheI18n && window.SalaheI18n.getLang && window.SalaheI18n.getLang()) || 'en';
    recognition.lang = lang === 'hi' ? 'hi-IN' : (lang === 'kn' ? 'kn-IN' : 'en-IN');
    recognition.onresult = function(event) {
      const text = event.results[0][0].transcript;
      onResult && onResult(text);
    };
    recognition.onerror = function() {
      // no-op simple demo
    };
    recognition.start();
  }

  window.SalaheVoice = { speak, startListening };
})();


