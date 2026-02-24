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

  const SIZE = 38;  // size of each mini cube
  const GAP = 4;    // gap between cubes
  const STEP = SIZE + GAP;
  const OFFSET = STEP; // center offset (so middle cube is at 0,0,0)

  // Escape cube position (corner: x=2, y=0, z=2 → top-front-right)
  const ESCAPE_X = 2, ESCAPE_Y = 0, ESCAPE_Z = 2;

  let cubeIndex = 0;

  for (let y = 0; y < 3; y++) {
    for (let z = 0; z < 3; z++) {
      for (let x = 0; x < 3; x++) {
        const cube = document.createElement('div');
        cube.className = 'mini-cube';

        const tx = (x - 1) * STEP;
        const ty = (y - 1) * STEP;
        const tz = (z - 1) * STEP;

        const homeTransform = `translate3d(${tx}px, ${ty}px, ${tz}px)`;
        cube.style.setProperty('--home-pos', homeTransform);
        cube.style.transform = homeTransform;

        // Is this the escaping cube?
        if (x === ESCAPE_X && y === ESCAPE_Y && z === ESCAPE_Z) {
          cube.classList.add('escaping');
        }

        // Create 6 faces
        const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
        faces.forEach((dir) => {
          const face = document.createElement('div');
          face.className = `face face-${dir}`;

          // Pick color from palette based on cube position
          const colorIndex = y * 3 + x;
          face.style.background = palette[dir][colorIndex];

          // Add subtle inner shadow for depth
          face.style.boxShadow = 'inset 0 0 0 1px rgba(255,255,255,0.18)';

          cube.appendChild(face);
        });

        assembly.appendChild(cube);
        cubeIndex++;
      }
    }
  }

  // Position the assembly so it's centered
  assembly.style.transformOrigin = 'center center';
})();


// ===== MOUSE PARALLAX =====
(function () {
  const stage = document.getElementById('cubeStage');
  if (!stage) return;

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
