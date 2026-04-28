const weatherSys = {
    select: null,
    particles: null,
    tempSpan: null,
    init() {
        this.select = document.getElementById('weatherSelect');
        this.particles = document.getElementById('weatherParticles');
        this.tempSpan = document.getElementById('weatherTemp');
        this.select.addEventListener('change', () => this.apply());
        this.apply();
    },
    apply() {
        const type = this.select.value;
        let count = 0, preset = 'snow', temp = '';
        if (type === 'rain') { count = 800; preset = 'rain'; temp = '12°C 🌧️'; }
        else if (type === 'snow') { count = 600; preset = 'snow'; temp = '-2°C ❄️'; }
        else if (type === 'mist') { count = 200; preset = 'dust'; temp = '8°C 🌫️'; }
        else { count = 0; temp = '22°C ☀️'; }
        this.particles.setAttribute('particle-system', `preset: ${preset}; particleCount: ${count}`);
        this.tempSpan.innerText = temp;
        analytics.logEvent('weather_change', { type });
    }
};