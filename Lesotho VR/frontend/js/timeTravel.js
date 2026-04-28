const timeTravel = {
    blend: 0,
    slider: null,
    yearLabel: null,
    modernBox: null,
    historicalBox: null,
    init() {
        this.slider = document.getElementById('timeSlider');
        this.yearLabel = document.getElementById('yearLabel');
        this.modernBox = document.getElementById('modernBox');
        this.historicalBox = document.getElementById('historicalBox');
        this.slider.addEventListener('input', (e) => this.setBlend(e.target.value / 100));
        const saved = localStorage.getItem('timeBlend');
        this.setBlend(saved !== null ? parseFloat(saved) : 0);
    },
    setBlend(val) {
        this.blend = Math.min(1, Math.max(0, val));
        this.slider.value = this.blend * 100;
        const year = Math.round(2024 - this.blend * 174);
        this.yearLabel.innerText = year;
        if (this.modernBox && this.historicalBox) {
            this.modernBox.setAttribute('material', 'opacity', 1 - this.blend);
            this.historicalBox.setAttribute('material', 'opacity', this.blend);
            this.historicalBox.setAttribute('material', 'color', '#D2B48C');
        }
        localStorage.setItem('timeBlend', this.blend);
        analytics.logEvent('time_travel', { blend: this.blend, year });
    },
    setYear(year) {
        let blendVal = (2024 - year) / 174;
        blendVal = Math.min(1, Math.max(0, blendVal));
        this.setBlend(blendVal);
        this.speak(`Traveling to ${year}`);
    },
    speak(msg) {
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(new SpeechSynthesisUtterance(msg));
        }
    }
};