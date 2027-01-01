/* A small figure that performs each exercise.
   A movement is two poses; the figure moves smoothly between them. */
(() => {
  const P = (head, sh, hip, knee, foot, elbow, hand) => ({ head, sh, hip, knee, foot, elbow, hand });
  const stand = (elbow, hand) => P([200, 72], [196, 112], [192, 182], [198, 234], [190, 284], elbow, hand);
  const MOVES = {
    squat: { a: stand([174, 146], [184, 112]), b: P([222, 134], [206, 168], [154, 226], [224, 230], [190, 284], [184, 200], [194, 166]), gear: 'plate' },
    deadlift: { a: stand([200, 152], [206, 190]), b: P([256, 132], [230, 154], [158, 190], [208, 236], [190, 284], [232, 196], [232, 238]), gear: 'plate' },
    bench: { a: P([104, 196], [142, 206], [222, 208], [274, 218], [280, 284], [146, 160], [150, 116]), b: P([104, 196], [142, 206], [222, 208], [274, 218], [280, 284], [172, 228], [156, 182]), gear: 'plate', prop: 'bench' },
    pushup: { a: P([306, 172], [272, 192], [188, 226], [128, 252], [66, 280], [272, 238], [274, 284]), b: P([308, 228], [272, 244], [188, 256], [128, 268], [66, 280], [230, 246], [274, 284]) },
    pullup: { a: P([196, 112], [198, 148], [194, 218], [212, 258], [176, 284], [208, 102], [206, 58]), b: P([194, 38], [194, 78], [190, 148], [210, 190], [172, 212], [226, 104], [206, 58]), prop: 'bar' },
    curl: { a: stand([196, 156], [212, 196]), b: stand([200, 156], [232, 120]), gear: 'dumbbell' },
    swing: { a: P([256, 136], [230, 158], [156, 194], [206, 236], [190, 284], [208, 196], [176, 228]), b: stand([232, 128], [272, 120]), gear: 'bell' },
    row: { a: P([216, 134], [200, 172], [170, 238], [222, 188], [268, 250], [232, 186], [266, 198]), b: P([86, 132], [98, 172], [124, 238], [196, 222], [268, 250], [70, 208], [126, 206]), prop: 'rower' },
    legs: { a: P([118, 120], [122, 160], [150, 226], [216, 222], [212, 278], [112, 200], [150, 222]), b: P([118, 120], [122, 160], [150, 226], [216, 222], [280, 206], [112, 200], [150, 222]), prop: 'seat' },
    push: { a: P([104, 142], [116, 180], [150, 240], [196, 178], [242, 210], [126, 218], [158, 240]), b: P([104, 142], [116, 180], [150, 240], [222, 204], [288, 170], [126, 218], [158, 240]), prop: 'sled' },
    crunch: { a: P([86, 176], [122, 194], [190, 204], [252, 206], [256, 284], [80, 210], [78, 172]), b: P([128, 118], [142, 156], [190, 204], [252, 206], [256, 284], [104, 148], [116, 112]), prop: 'ball' },
    roll: { a: P([90, 226], [122, 238], [186, 246], [238, 218], [256, 284], [92, 262], [70, 284]), b: P([118, 226], [150, 238], [214, 246], [256, 212], [256, 284], [112, 264], [78, 284]), prop: 'roller' },
    jump: { a: P([200, 80], [196, 120], [188, 188], [206, 236], [190, 284], [176, 156], [212, 180]), b: P([200, 44], [198, 84], [194, 154], [200, 204], [192, 250], [178, 122], [214, 146]), prop: 'rope', speed: 2 },
    run: { cycle: 'run', prop: 'belt' }, bike: { cycle: 'bike', prop: 'bike' }, stride: { cycle: 'stride', prop: 'stride' },
  };
  const INK = '#3a0716', SHIRT = '#ffffff', SKIN = '#a5573a', SUN = '#ff5a1f', GOLD = '#ffc24a';
  const el = (n, a, parent) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in a) e.setAttribute(k, a[k]); parent.append(e); return e; };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  // Finds the middle joint when both ends of a limb are fixed.
  const joint = (a, b, l1, l2, side) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .5), base = Math.atan2(dy, dx);
    const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * side;
    return [a[0] + Math.cos(base + k) * l1, a[1] + Math.sin(base + k) * l1];
  };
  const PROPS = {
    bench: '<path d="M78 226H246M104 226v58M222 226v58" stroke="#3a0716" stroke-width="12"/>',
    bar: '<path d="M120 56H290M130 56V284M282 56V284" stroke="#3a0716" stroke-width="9" opacity=".85"/>',
    rower: '<path d="M70 262H300M84 262v22M288 262v22M268 262V196" stroke="#3a0716" stroke-width="9"/><circle cx="296" cy="206" r="26" fill="#ffc24a" stroke="#3a0716" stroke-width="7"/>',
    seat: '<path d="M92 152L126 246H206M150 246v38" stroke="#3a0716" stroke-width="11"/>',
    sled: '<path d="M78 176L128 262H176M150 262v22M210 284L330 150" stroke="#3a0716" stroke-width="10"/>',
    ball: '<circle cx="186" cy="246" r="40" fill="#ffc24a"/>',
    belt: '<path d="M84 288H300" stroke="#3a0716" stroke-width="14"/><path d="M290 284L314 170H280" stroke="#3a0716" stroke-width="9"/>',
    bike: '<path d="M164 196L196 256L262 170M262 170l20-16M196 256H270" stroke="#3a0716" stroke-width="9"/><path d="M146 194h40" stroke="#3a0716" stroke-width="13"/><circle cx="276" cy="246" r="36" fill="#ffc24a" stroke="#3a0716" stroke-width="7"/><path d="M160 288H300" stroke="#3a0716" stroke-width="8"/>',
    stride: '<path d="M262 284L286 110M110 288H310" stroke="#3a0716" stroke-width="9"/><circle cx="276" cy="246" r="32" fill="#ffc24a" stroke="#3a0716" stroke-width="7"/>',
  };
  window.Figure = function (svg, name) {
    const g = el('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    const prop = el('g', {}, g), rope = el('ellipse', { stroke: INK, 'stroke-width': 4 }, g), roller = el('circle', { r: 15, fill: GOLD }, g);
    const limb = (c, w) => el('path', { stroke: c, 'stroke-width': w }, g);
    const farArm = limb('#8a452c', 14), farLeg = limb('#8a452c', 19), farShoe = limb('#ffc24a', 13), leg = limb(SKIN, 21), shorts = limb(INK, 27), shoe = limb('#ffc24a', 14), torso = limb(SHIRT, 36);
    const head = el('circle', { r: 21, fill: SKIN }, g), hair = el('path', { fill: INK }, g), band = el('path', { stroke: SUN, 'stroke-width': 6 }, g);
    const plate = el('g', {}, g); plate.innerHTML = `<g class="p"><circle r="40" fill="${SUN}" stroke="${INK}" stroke-width="6"/><path d="M0-30V30M-30 0H30M-21-21L21 21M21-21L-21 21" stroke="${GOLD}" stroke-width="7"/><circle r="9" fill="${INK}"/></g>`;
    const bell = el('g', {}, g); bell.innerHTML = `<path d="M-10 14V0H10V14" stroke="${INK}" stroke-width="7"/><circle cy="28" r="20" fill="${SUN}"/>`;
    const dumb = el('g', {}, g); dumb.innerHTML = `<circle r="17" fill="${SUN}" stroke="${INK}" stroke-width="6"/>`;
    const arm = limb(SKIN, 15);
    const line = (...p) => 'M' + p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L');
    let move, from = null, blend = 1, last;
    const poseAt = t => {
      const m = MOVES[move];
      if (!m.cycle) { const k = (1 - Math.cos(t * 2.3 * (m.speed || 1))) / 2, o = {}; for (const j in m.a) o[j] = mix(m.a[j], m.b[j], k); return o; }
      const w = t * (m.cycle === 'run' ? 8 : 5), o = {};
      if (m.cycle === 'run') {
        const bob = Math.abs(Math.sin(w)) * -7;
        o.hip = [190, 184 + bob]; o.sh = [204, 116 + bob]; o.head = [214, 76 + bob];
        const foot = p => [190 + Math.cos(p) * 52, 276 - Math.max(0, Math.sin(p)) * 50];
        o.foot = foot(w); o.foot2 = foot(w + Math.PI); o.knee = joint(o.hip, o.foot, 52, 54, -1); o.knee2 = joint(o.hip, o.foot2, 52, 54, -1);
        const hand = p => [216 + Math.cos(p) * 34, 158 + bob - Math.cos(p) * 14]; o.hand = hand(w + Math.PI); o.hand2 = hand(w);
      } else if (m.cycle === 'bike') {
        o.hip = [166, 180]; o.sh = [214, 124]; o.head = [238, 92]; o.hand = [276, 156]; o.hand2 = [280, 158];
        const foot = p => [200 + Math.cos(p) * 22, 250 + Math.sin(p) * 22];
        o.foot = foot(w); o.foot2 = foot(w + Math.PI); o.knee = joint(o.hip, o.foot, 54, 54, -1); o.knee2 = joint(o.hip, o.foot2, 54, 54, -1);
      } else {
        o.hip = [184, 174]; o.sh = [194, 108]; o.head = [200, 68];
        const foot = p => [190 + Math.cos(p) * 42, 268 + Math.sin(p) * 10];
        o.foot = foot(w); o.foot2 = foot(w + Math.PI); o.knee = joint(o.hip, o.foot, 52, 52, -1); o.knee2 = joint(o.hip, o.foot2, 52, 52, -1);
        o.hand = [250 - Math.cos(w) * 22, 130]; o.hand2 = [250 + Math.cos(w) * 22, 130];
      }
      o.elbow = joint(o.sh, o.hand, 40, 42, 1); o.elbow2 = joint(o.sh, o.hand2, 40, 42, 1); return o;
    };
    const draw = t => {
      let p = poseAt(t);
      if (from && blend < 1) { const q = {}; for (const j in p) q[j] = mix(from[j] || p[j], p[j], blend); p = q; }
      last = p; const m = MOVES[move], show = (e, v) => e.style.display = v ? '' : 'none';
      leg.setAttribute('d', line(p.hip, p.knee, p.foot)); shorts.setAttribute('d', line(p.hip, mix(p.hip, p.knee, .55)));
      shoe.setAttribute('d', line(p.foot, [p.foot[0] + 16, p.foot[1] + 1])); torso.setAttribute('d', line(mix(p.sh, p.hip, .08), mix(p.sh, p.hip, .86)));
      arm.setAttribute('d', line(p.sh, p.elbow, p.hand));
      const two = !!p.foot2; [farArm, farLeg, farShoe].forEach(e => show(e, two));
      if (two) { farLeg.setAttribute('d', line(p.hip, p.knee2, p.foot2)); farShoe.setAttribute('d', line(p.foot2, [p.foot2[0] + 16, p.foot2[1] + 1])); farArm.setAttribute('d', line(p.sh, p.elbow2, p.hand2)); }
      const lean = Math.atan2(p.head[0] - p.sh[0], p.sh[1] - p.head[1]) * 180 / Math.PI, at = `translate(${p.head[0]} ${p.head[1]}) rotate(${lean})`;
      head.setAttribute('cx', p.head[0]); head.setAttribute('cy', p.head[1]);
      hair.setAttribute('d', 'M-22 2C-26-26 18-32 21-8C10-10-4-10-10 4L-14 12Z'); hair.setAttribute('transform', at); band.setAttribute('d', 'M-20-6Q0-15 20-7'); band.setAttribute('transform', at);
      const hold = (e, v) => { show(e, v); if (v) e.setAttribute('transform', `translate(${p.hand[0]} ${p.hand[1]})`); };
      hold(plate, m.gear === 'plate'); hold(bell, m.gear === 'bell'); hold(dumb, m.gear === 'dumbbell');
      show(rope, m.prop === 'rope'); show(roller, m.prop === 'roller');
      if (m.prop === 'rope') { const s = Math.cos(t * 4.6); rope.setAttribute('cx', 196); rope.setAttribute('cy', 160); rope.setAttribute('rx', 78); rope.setAttribute('ry', 134); rope.setAttribute('transform', `rotate(${s * 6} 196 160)`); }
      if (m.prop === 'roller') { roller.setAttribute('cx', p.hip[0]); roller.setAttribute('cy', 270); }
    };
    this.set = n => { if (n === move) return; from = last; blend = from ? 0 : 1; move = n; prop.innerHTML = PROPS[MOVES[n].prop] || ''; if (still.matches) { blend = 1; draw(.7); } };
    const still = matchMedia('(prefers-reduced-motion: reduce)'); let seen = true, prev = 0, clock = 0;
    new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(svg);
    this.set(name); draw(.7);
    const tick = now => { const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (seen && !still.matches) { clock += dt; blend = Math.min(1, blend + dt * 2.5); draw(clock); } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  window.Figure.moves = Object.keys(MOVES);
})();
