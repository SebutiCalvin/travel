const aiGuide = {
    facts: {
        thaba: "Thaba-Bosiu, the Mountain of Night, never fell to enemies.",
        maletsunyane: "Maletsunyane Falls plunges 192m – 'place of smoke'.",
        katse: "Katse Dam, an engineering marvel, supplies water to South Africa.",
        sani: "Sani Pass at 2876m – one of Africa's most dangerous roads."
    },
    init() {
        document.getElementById('askBtn').onclick = () => this.ask();
        this.bubble = document.getElementById('speechBubble');
    },
    ask() {
        const q = document.getElementById('userQuestion').value.toLowerCase();
        let reply = "Ask about Thaba-Bosiu, Maletsunyane, Katse, or Sani Pass.";
        if (q.includes('thaba') || q.includes('mountain')) reply = this.facts.thaba;
        else if (q.includes('fall') || q.includes('water')) reply = this.facts.maletsunyane;
        else if (q.includes('dam')) reply = this.facts.katse;
        else if (q.includes('pass')) reply = this.facts.sani;
        else if (q.includes('hello')) reply = "Dumela! Welcome to Lesotho.";
        document.getElementById('aiResponse').innerHTML = `<strong>King Moshoeshoe:</strong> ${reply}`;
        this.speak(reply);
        this.showBubble(reply);
        analytics.logEvent('ai_question', { question: q });
    },
    speak(text) {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
        }
    },
    showBubble(text) {
        this.bubble.setAttribute('text', 'value', text);
        this.bubble.setAttribute('visible', 'true');
        setTimeout(() => this.bubble.setAttribute('visible', 'false'), 4000);
    }
};