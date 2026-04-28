const analytics = {
    events: [],
    sessionId: null,
    init() {
        this.sessionId = 'sess_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
        setInterval(() => this.flush(), 30000);
        window.addEventListener('beforeunload', () => this.flush());
        this.logEvent('session_start', {});
    },
    logEvent(type, data) {
        this.events.push({ type, data, timestamp: Date.now(), sessionId: this.sessionId });
        if (this.events.length >= 10) this.flush();
    },
    flush() {
        if (!this.events.length) return;
        const existing = JSON.parse(localStorage.getItem('analytics_log') || '[]');
        const merged = existing.concat(this.events);
        localStorage.setItem('analytics_log', JSON.stringify(merged.slice(-500)));
        this.events = [];
    }
};