// ===== BUILD 3x3x3 CUBE =====
(function () {
  const assembly = document.getElementById('cubeAssembly');
  if (!assembly) return;

  // Browserbase-style vibrant colors
  const palette = {
    front: ['#F97316', '#F97316', '#F97316', '#F97316', '#F97316', '#F97316', '#F97316', '#F97316', '#F97316'],
    back: ['#6366F1', '#6366F1', '#6366F1', '#6366F1', '#6366F1', '#6366F1', '#6366F1', '#6366F1', '#6366F1'],
    right: ['#3B82F6', '#3B82F6', '#3B82F6', '#3B82F6', '#3B82F6', '#3B82F6', '#3B82F6', '#3B82F6', '#3B82F6'],
    left: ['#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E', '#22C55E'],
    top: ['#FACC15', '#FACC15', '#FACC15', '#FACC15', '#FACC15', '#FACC15', '#FACC15', '#FACC15', '#FACC15'],
    bottom: ['#EC4899', '#EC4899', '#EC4899', '#EC4899', '#EC4899', '#EC4899', '#EC4899', '#EC4899', '#EC4899'],
  };

  // Responsive sizing
  const w = window.innerWidth;
  let SIZE, GAP, HALF, RADIUS;

  if (w <= 480) {
    SIZE = 26; GAP = 3; HALF = 13; RADIUS = 3;
  } else if (w <= 768) {
    SIZE = 32; GAP = 3; HALF = 16; RADIUS = 4;
  } else {
    SIZE = 38; GAP = 4; HALF = 19; RADIUS = 5;
  }

  const STEP = SIZE + GAP;

  // Escape cube position (corner: x=2, y=0, z=2)
  const ESCAPE_X = 2, ESCAPE_Y = 0, ESCAPE_Z = 2;

  for (let y = 0; y < 3; y++) {
    for (let z = 0; z < 3; z++) {
      for (let x = 0; x < 3; x++) {
        const cube = document.createElement('div');
        cube.className = 'mini-cube';
        cube.style.width = SIZE + 'px';
        cube.style.height = SIZE + 'px';

        const tx = (x - 1) * STEP;
        const ty = (y - 1) * STEP;
        const tz = (z - 1) * STEP;

        const homeTransform = `translate3d(${tx}px, ${ty}px, ${tz}px)`;
        cube.style.setProperty('--home-pos', homeTransform);
        cube.style.transform = homeTransform;

        if (x === ESCAPE_X && y === ESCAPE_Y && z === ESCAPE_Z) {
          cube.classList.add('escaping');
        }

        const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
        faces.forEach((dir) => {
          const face = document.createElement('div');
          face.className = `face face-${dir}`;
          face.style.width = SIZE + 'px';
          face.style.height = SIZE + 'px';
          face.style.borderRadius = RADIUS + 'px';

          // Position each face dynamically
          switch (dir) {
            case 'front': face.style.transform = `translateZ(${HALF}px)`; break;
            case 'back': face.style.transform = `rotateY(180deg) translateZ(${HALF}px)`; break;
            case 'right': face.style.transform = `rotateY(90deg) translateZ(${HALF}px)`; break;
            case 'left': face.style.transform = `rotateY(-90deg) translateZ(${HALF}px)`; break;
            case 'top': face.style.transform = `rotateX(90deg) translateZ(${HALF}px)`; break;
            case 'bottom': face.style.transform = `rotateX(-90deg) translateZ(${HALF}px)`; break;
          }

          const colorIndex = y * 3 + x;
          face.style.background = palette[dir][colorIndex];
          face.style.boxShadow = 'inset 0 0 0 1px rgba(255,255,255,0.18)';

          cube.appendChild(face);
        });

        assembly.appendChild(cube);
      }
    }
  }

  assembly.style.transformOrigin = 'center center';
})();


// ===== MOUSE PARALLAX =====
(function () {
  const stage = document.getElementById('cubeStage');
  if (!stage) return;

  // Skip parallax on touch devices
  if ('ontouchstart' in window) return;

  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 14;
    my = (e.clientY / window.innerHeight - 0.5) * 10;
  });

  (function tick() {
    cx += (mx - cx) * 0.045;
    cy += (my - cy) * 0.045;
    stage.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(tick);
  })();
})();


// ===== PILL MAGNETIC HOVER =====
(function () {
  const pill = document.querySelector('.pill');
  if (!pill) return;

  // Skip on touch devices
  if ('ontouchstart' in window) return;

  pill.addEventListener('mousemove', (e) => {
    const r = pill.getBoundingClientRect();
    const dx = (e.clientX - r.left - r.width / 2) * 0.1;
    const dy = (e.clientY - r.top - r.height / 2) * 0.1;
    pill.style.transform = `translate(${dx}px, ${dy}px)`;
  });

  pill.addEventListener('mouseleave', () => {
    pill.style.transition = 'transform 0.35s cubic-bezier(0.16,1,0.3,1)';
    pill.style.transform = 'translate(0,0)';
    setTimeout(() => { pill.style.transition = ''; }, 350);
  });
})();
