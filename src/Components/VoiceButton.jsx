const VoiceButton = ({ text }) => {
  const handleSpeak = () => {
    if (!text) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.cancel(); // stop previous speech
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      onClick={handleSpeak}
      className="px-3 py-1 border rounded text-sm"
    >
      🔊 Read Aloud
    </button>
  );
};

export default VoiceButton;
