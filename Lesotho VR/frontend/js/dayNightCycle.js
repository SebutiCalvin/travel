const dayNightCycle = {
    timeOfDay: 0.25,
    sunLight: null,
    ambientLight: null,
    sky: null,
    init() {
        this.sunLight = document.getElementById('sunLight');
        this.ambientLight = document.getElementById('ambientLight');
        this.sky = document.getElementById('dynamicSky');
        setInterval(() => {
            this.timeOfDay = (this.timeOfDay + 0.001) % 1;
            this.update();
        }, 1000);
        this.update();
    },
    update() {
        const angle = this.timeOfDay * Math.PI * 2;
        const height = Math.sin(angle);
        const intensity = Math.max(0, Math.sin(angle)) * 1.2;
        const x = Math.cos(angle) * 15;
        const z = Math.sin(angle) * 15;
        this.sunLight.setAttribute('position', `${x} ${height * 12 + 5} ${z}`);
        this.sunLight.setAttribute('intensity', intensity);
        this.ambientLight.setAttribute('intensity', 0.3 + intensity * 0.3);
        const skyColor = this.interpolateColor(0x4a90e2, 0x0a1030, intensity);
        this.sky.setAttribute('color', `#${skyColor}`);
    },
    interpolateColor(c1, c2, f) {
        const r1 = (c1 >> 16) & 0xff, g1 = (c1 >> 8) & 0xff, b1 = c1 & 0xff;
        const r2 = (c2 >> 16) & 0xff, g2 = (c2 >> 8) & 0xff, b2 = c2 & 0xff;
        const r = Math.round(r1 + (r2 - r1) * f);
        const g = Math.round(g1 + (g2 - g1) * f);
        const b = Math.round(b1 + (b2 - b1) * f);
        return ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
    }
};