const treasure = {
    score: 0,
    collected: new Set(),
    items: [
        { id: 'shield', name: "Moshoeshoe's Shield", pos: {x:1, y:0.5, z:-9}, points:100 },
        { id: 'blanket', name: "Basotho Blanket", pos: {x:-2, y:0.5, z:-7}, points:80 },
        { id: 'spear', name: "Royal Spear", pos: {x:0.5, y:0.5, z:-6}, points:120 }
    ],
    init() {
        this.load();
        this.spawn();
        this.setupCursor();
        document.getElementById('resetTreasureBtn').onclick = () => this.reset();
        this.updateUI();
        this.updateMission();
    },
    spawn() {
        const group = document.getElementById('treasureGroup');
        group.innerHTML = '';
        this.items.forEach(item => {
            if (this.collected.has(item.id)) return;
            const entity = document.createElement('a-entity');
            entity.setAttribute('position', `${item.pos.x} ${item.pos.y} ${item.pos.z}`);
            entity.setAttribute('geometry', 'primitive: sphere; radius: 0.35');
            entity.setAttribute('material', 'color: #FFD700; emissive: #442200');
            entity.setAttribute('class', 'treasure');
            entity.setAttribute('data-id', item.id);
            entity.setAttribute('animation', 'property: scale; from: 1 1 1; to: 1.3 1.3 1.3; dur: 800; dir: alternate; loop: true');
            group.appendChild(entity);
        });
    },
    setupCursor() {
        const cursor = document.getElementById('cursor');
        cursor.addEventListener('click', (e) => {
            const target = e.detail.intersectedEl;
            if (target && target.classList && target.classList.contains('treasure')) {
                const id = target.getAttribute('data-id');
                this.collect(id);
                target.parentNode.removeChild(target);
            }
        });
    },
    collect(id) {
        const item = this.items.find(i => i.id === id);
        if (!item || this.collected.has(id)) return;
        this.score += item.points;
        this.collected.add(id);
        this.playSound();
        this.sparkle(item.pos);
        this.save();
        this.updateUI();
        this.updateMission();
        this.showToast(`+${item.points} points! Found ${item.name}`);
        analytics.logEvent('treasure_collected', { id, points: item.points, totalScore: this.score });
        if (this.collected.size === this.items.length) this.showToast("🏆 MISSION COMPLETE! Master Explorer!");
    },
    playSound() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.frequency.value = 880;
            gain.gain.value = 0.15;
            osc.start();
            gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.3);
            osc.stop(ctx.currentTime + 0.3);
        } catch(e) {}
    },
    sparkle(pos) {
        const scene = document.querySelector('a-scene');
        for (let i=0; i<20; i++) {
            const p = document.createElement('a-entity');
            p.setAttribute('position', `${pos.x} ${pos.y+0.3} ${pos.z}`);
            p.setAttribute('geometry', 'primitive: sphere; radius: 0.05');
            p.setAttribute('material', 'color: gold; emissive: yellow');
            p.setAttribute('animation', `property: position; to: ${pos.x+(Math.random()-0.5)*2} ${pos.y+1+Math.random()} ${pos.z+(Math.random()-0.5)*2}; dur: 500`);
            p.setAttribute('animation__fade', 'property: material.opacity; from: 1; to: 0; dur: 500');
            scene.appendChild(p);
            setTimeout(() => p.remove(), 500);
        }
    },
    updateUI() {
        document.getElementById('scoreDisplay').innerHTML = `Score: ${this.score}`;
        const listDiv = document.getElementById('treasureList');
        listDiv.innerHTML = this.items.map(i => `${this.collected.has(i.id) ? '✅' : '🔴'} ${i.name} (${i.points} pts)`).join('<br>');
    },
    updateMission() {
        const remaining = this.items.length - this.collected.size;
        const missionElem = document.getElementById('missionText');
        if (missionElem) {
            if (remaining === 0) missionElem.innerHTML = "✅ MISSION COMPLETE! You are a Master Explorer!";
            else missionElem.innerHTML = `🔍 Find ${remaining} more legendary treasure${remaining>1?'s':''} of Lesotho`;
        }
    },
    save() { localStorage.setItem('treasureScore', this.score); localStorage.setItem('collected', JSON.stringify([...this.collected])); },
    load() { this.score = parseInt(localStorage.getItem('treasureScore')||'0'); const saved = localStorage.getItem('collected'); if(saved) this.collected = new Set(JSON.parse(saved)); },
    reset() { this.score = 0; this.collected.clear(); this.save(); this.updateUI(); this.updateMission(); this.spawn(); this.showToast("Game reset! Treasures respawned."); },
    showToast(msg) { const toast = document.createElement('div'); toast.className = 'toast'; toast.innerText = msg; document.body.appendChild(toast); setTimeout(()=>toast.remove(),2500); }
};