const minimap = {
    canvas: null,
    ctx: null,
    init() {
        this.canvas = document.getElementById('minimapCanvas');
        this.ctx = this.canvas.getContext('2d');
        setInterval(() => this.draw(), 100);
    },
    draw() {
        if (!this.ctx) return;
        const w = this.canvas.width, h = this.canvas.height;
        this.ctx.clearRect(0, 0, w, h);
        this.ctx.fillStyle = '#1a3a1a';
        this.ctx.beginPath();
        this.ctx.arc(w/2, h/2, w/2, 0, Math.PI*2);
        this.ctx.fill();
        const rig = document.getElementById('rig');
        const playerPos = rig ? rig.getAttribute('position') : { x:0, z:0 };
        const toRadar = (x, z) => ({ x: (x + 30) / 60 * w, y: (z + 30) / 60 * h });
        if (treasure.items) {
            treasure.items.forEach(item => {
                if (treasure.collected.has(item.id)) return;
                const p = toRadar(item.pos.x, item.pos.z);
                this.ctx.fillStyle = 'gold';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, 4, 0, Math.PI*2);
                this.ctx.fill();
            });
        }
        const ghost = document.getElementById('ghostAvatar');
        if (ghost && ghost.getAttribute('visible') === 'true') {
            const gp = ghost.getAttribute('position');
            if (gp) {
                const p = toRadar(gp.x, gp.z);
                this.ctx.fillStyle = 'cyan';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, 5, 0, Math.PI*2);
                this.ctx.fill();
            }
        }
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.arc(w/2, h/2, 6, 0, Math.PI*2);
        this.ctx.fill();
        this.ctx.fillStyle = 'black';
        this.ctx.beginPath();
        this.ctx.arc(w/2, h/2, 3, 0, Math.PI*2);
        this.ctx.fill();
        const camera = document.getElementById('camera');
        const rot = camera ? camera.getAttribute('rotation') : { y:0 };
        const angleRad = rot.y * Math.PI / 180;
        const dirX = Math.sin(angleRad) * 12;
        const dirZ = Math.cos(angleRad) * 12;
        this.ctx.beginPath();
        this.ctx.moveTo(w/2, h/2);
        this.ctx.lineTo(w/2 + dirX, h/2 - dirZ);
        this.ctx.strokeStyle = '#ffd966';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }
};