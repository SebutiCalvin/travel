const handInteractions = {
    init() {
        const cursor = document.getElementById('cursor');
        cursor.addEventListener('click', (e) => {
            const target = e.detail.intersectedEl;
            if (target && target.classList && target.classList.contains('treasure')) {
                treasure.collect(target.getAttribute('data-id'));
                target.parentNode.removeChild(target);
            }
        });
        this.spawnGrabbableRocks();
    },
    spawnGrabbableRocks() {
        for (let i = 0; i < 8; i++) {
            const rock = document.createElement('a-entity');
            const angle = Math.random() * Math.PI * 2;
            const rad = 5 + Math.random() * 10;
            const x = Math.cos(angle) * rad;
            const z = Math.sin(angle) * rad;
            rock.setAttribute('position', `${x} 0.2 ${z-5}`);
            rock.setAttribute('geometry', 'primitive: dodecahedron; radius: 0.2');
            rock.setAttribute('material', 'color: #888; roughness: 0.9');
            rock.setAttribute('class', 'grabbable');
            document.querySelector('a-scene').appendChild(rock);
        }
    }
};