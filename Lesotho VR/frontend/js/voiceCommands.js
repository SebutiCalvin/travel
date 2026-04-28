const voiceCommands = {
    recognition: null,
    init() {
        if (!('webkitSpeechRecognition' in window)) return;
        this.recognition = new webkitSpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;
        document.getElementById('voiceTimeBtn').onclick = () => this.recognition.start();
        this.recognition.onresult = (e) => this.process(e.results[0][0].transcript.toLowerCase());
    },
    process(cmd) {
        const yearMatch = cmd.match(/\b(18[5-9][0-9]|19[0-9]{2}|20[0-2][0-4])\b/);
        if (yearMatch) {
            timeTravel.setYear(parseInt(yearMatch[0]));
        } else if (cmd.includes('rain')) {
            weatherSys.select.value = 'rain';
            weatherSys.apply();
        } else if (cmd.includes('snow')) {
            weatherSys.select.value = 'snow';
            weatherSys.apply();
        } else if (cmd.includes('sunny')) {
            weatherSys.select.value = 'sunny';
            weatherSys.apply();
        } else if (cmd.includes('treasure')) {
            treasure.showToast("Find the golden orbs!");
        } else if (cmd.includes('ghost')) {
            ghosts.playSelected();
        } else {
            document.getElementById('userQuestion').value = cmd;
            aiGuide.ask();
        }
        analytics.logEvent('voice_command', { command: cmd });
    }
};