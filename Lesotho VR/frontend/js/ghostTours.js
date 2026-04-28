const ghosts = {
    recording: [],
    isRecording: false,
    db: null,
    init() {
        this.initDB();
        document.getElementById('startRecordBtn').onclick = () => this.start();
        document.getElementById('stopRecordBtn').onclick = () => this.stop();
        document.getElementById('playTourBtn').onclick = () => this.playSelected();
    },
    initDB() {
        const req = indexedDB.open('GhostTours', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('tours', { keyPath: 'name' });
        req.onsuccess = () => {
            this.db = req.result;
            this.loadList();
        };
    },
    start() {
        this.isRecording = true;
        this.recording = [];
        this.interval = setInterval(() => {
            const cam = document.getElementById('camera');
            this.recording.push({ pos: cam.getAttribute('position'), rot: cam.getAttribute('rotation'), time: Date.now() });
        }, 200);
        document.getElementById('startRecordBtn').disabled = true;
        document.getElementById('stopRecordBtn').disabled = false;
        analytics.logEvent('ghost_record_start', {});
    },
    async stop() {
        clearInterval(this.interval);
        this.isRecording = false;
        const name = prompt('Tour name:');
        if (name && this.db) {
            const tx = this.db.transaction('tours', 'readwrite');
            tx.objectStore('tours').put({ name, data: this.recording });
            await tx.done;
            this.loadList();
            analytics.logEvent('ghost_record_save', { name, frames: this.recording.length });
        }
        document.getElementById('startRecordBtn').disabled = false;
        document.getElementById('stopRecordBtn').disabled = true;
    },
    async loadList() {
        if (!this.db) return;
        const tx = this.db.transaction('tours', 'readonly');
        const all = await tx.objectStore('tours').getAll();
        const select = document.getElementById('tourSelect');
        select.innerHTML = all.map(t => `<option>${t.name}</option>`).join('');
    },
    async playSelected() {
        const name = document.getElementById('tourSelect').value;
        if (!name || !this.db) return;
        const tx = this.db.transaction('tours', 'readonly');
        const record = await tx.objectStore('tours').get(name);
        if (!record) return;
        this.playback(record.data);
        analytics.logEvent('ghost_play', { name });
    },
    playback(data) {
        const ghost = document.getElementById('ghostAvatar');
        ghost.setAttribute('visible', 'true');
        let idx = 0;
        const startOffset = data[0].time;
        const interval = setInterval(() => {
            if (idx >= data.length) {
                clearInterval(interval);
                ghost.setAttribute('visible', 'false');
                return;
            }
            const frame = data[idx];
            const now = Date.now();
            if (now >= startOffset + (frame.time - data[0].time)) {
                ghost.setAttribute('position', frame.pos);
                ghost.setAttribute('rotation', frame.rot);
                idx++;
            }
        }, 50);
    }
};