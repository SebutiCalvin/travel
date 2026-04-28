const worldBuilder = {
    active: false,
    palette: null,
    init() {
        document.getElementById('buildModeBtn').onclick = () => this.toggle();
    },
    toggle() {
        this.active = !this.active;
        if (this.active) this.createPalette();
        else if (this.palette) this.palette.remove();
        analytics.logEvent('build_mode', { active: this.active });
    },
    createPalette() {
        this.palette = document.createElement('div');
        this.palette.id = 'builderPalette';
        this.palette.style.cssText = `position:fixed; bottom:100px; left:20px; background:#000000aa; backdrop-filter:blur(8px); padding:12px; border-radius:20px; display:flex; gap:15px; z-index:300; border:1px solid gold;`;
        this.palette.innerHTML = `<div draggable="true" data-type="tree" style="cursor:grab;">🌳 Tree</div>
                                  <div draggable="true" data-type="rock" style="cursor:grab;">🪨 Rock</div>
                                  <div draggable="true" data-type="hut" style="cursor:grab;">🏠 Hut</div>`;
        document.body.appendChild(this.palette);
        document.querySelectorAll('#builderPalette div').forEach(el => {
            el.addEventListener('dragstart', e => e.dataTransfer.setData('type', el.getAttribute('data-type')));
        });
        const ground = document.querySelector('a-plane');
        ground.addEventListener('drop', (e) => {
            e.preventDefault();
            const type = e.dataTransfer.getData('type');
            const point = e.detail.intersection?.point || { x:0, y:0, z:-5 };
            this.placeObject(type, point);
        });
        ground.addEventListener('dragover', e => e.preventDefault());
    },
    placeObject(type, pos) {
        const entity = document.createElement('a-entity');
        entity.setAttribute('position', `${pos.x} ${pos.y+0.3} ${pos.z}`);
        if (type === 'tree') {
            entity.setAttribute('geometry', 'primitive: cone; radius: 0.3; height: 0.8');
            entity.setAttribute('material', 'color: #2E7D32');
        } else if (type === 'rock') {
            entity.setAttribute('geometry', 'primitive: dodecahedron; radius: 0.2');
            entity.setAttribute('material', 'color: #757575');
        } else if (type === 'hut') {
            entity.setAttribute('geometry', 'primitive: cylinder; radius: 0.4; height: 0.5');
            entity.setAttribute('material', 'color: #A0522D');
            const roof = document.createElement('a-entity');
            roof.setAttribute('geometry', 'primitive: cone; radius: 0.45; height: 0.4');
            roof.setAttribute('material', 'color: #D2691E');
            roof.setAttribute('position', '0 0.5 0');
            entity.appendChild(roof);
        }
        document.querySelector('a-scene').appendChild(entity);
        analytics.logEvent('build_place', { type });
    }
};