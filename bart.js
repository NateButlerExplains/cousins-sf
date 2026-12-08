/* BART to the city: walk from the house to Hayward BART, then the Green line into downtown SF.
   Animated like the Flights & vans map: a walker on the walking route, a train on the Green line. */
(function () {
  const C = window.TRIP_CONFIG || {};
  const H = window.TRIP_HOME || {};
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const HOME = [37.6716, -122.0792];
  // Real walking route from the house to Hayward BART (OpenStreetMap foot routing, about 0.5 mi)
  const WALK = [[37.6716, -122.0792], [37.67171, -122.07933], [37.67126, -122.07996], [37.67094, -122.08041], [37.67064, -122.0807], [37.67043, -122.08087],
    [37.67019, -122.08123], [37.6701, -122.08139], [37.6699, -122.08171], [37.66981, -122.08199], [37.67002, -122.08219], [37.67016, -122.08247],
    [37.67009, -122.08268], [37.67004, -122.08296], [37.6701, -122.08326], [37.6702, -122.08344], [37.67029, -122.08346], [37.6703, -122.08362],
    [37.67043, -122.08391], [37.67016, -122.08441], [37.66985, -122.08486], [37.66932, -122.08577], [37.66927, -122.08605], [37.66959, -122.08657], [37.66985, -122.08694]];
  // Green line stations, Hayward to Powell (the line keeps going to Daly City)
  const ST = [
    ['Hayward', 37.6699, -122.0870, 'start'], ['Bay Fair', 37.6970, -122.1265], ['San Leandro', 37.7219, -122.1609], ['Coliseum', 37.7536, -122.1969],
    ['Fruitvale', 37.7748, -122.2240], ['Lake Merritt', 37.7975, -122.2654], ['West Oakland', 37.8049, -122.2951],
    ['Embarcadero', 37.7930, -122.3968, 'sf'], ['Montgomery', 37.7893, -122.4014, 'sf'], ['Powell', 37.7844, -122.4079, 'sf']
  ];
  const GREEN = '#4DB848';
  const trainSvg = '<svg viewBox="0 0 64 26" aria-hidden="true"><rect x="1" y="3" width="60" height="18" rx="7" fill="#e9edf2" stroke="#1b2430" stroke-width="1.5"/>' +
    '<path d="M50 3h4q7 0 7 7v4h-11z" fill="#2c4d6b"/><rect x="6" y="7" width="9" height="7" rx="1.5" fill="#2c4d6b"/><rect x="18" y="7" width="9" height="7" rx="1.5" fill="#2c4d6b"/>' +
    '<rect x="30" y="7" width="9" height="7" rx="1.5" fill="#2c4d6b"/><rect x="1" y="16" width="60" height="2.6" fill="' + GREEN + '"/>' +
    '<circle cx="12" cy="23" r="2.4" fill="#1b2430"/><circle cx="50" cy="23" r="2.4" fill="#1b2430"/></svg>';
  const walkerSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="13" cy="4" r="2.2"/><path d="M10.6 8.2 8 9.6 6.7 13l1.6.6 1-2.6 1.2-.6-1.3 6.1L6 21l1.4 1.1 3.4-3.6.8-3 2 2V22h1.8v-6.1l-2-2.2.6-2.9 1 1.6 3.3 1.3.6-1.6-2.7-1.1-1.5-2.6c-.5-.8-1.3-1.2-2.2-1.1z"/></svg>';

  const sheet = document.createElement('section');
  sheet.className = 'fsheet bsheet'; sheet.id = 'bsheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'bTitle');
  const step = (n, t, d) => '<div class="bstep"><i>' + n + '</i><div><b>' + t + '</b><span>' + d + '</span></div></div>';
  sheet.innerHTML =
    '<div class="fwrap">' +
    '<div class="fhead"><h2 id="bTitle">BART <span>to the city</span></h2><button class="fx" id="bClose" type="button">&#10005; Back</button></div>' +
    '<div class="fsub">From our front door to downtown San Francisco in about 45 minutes. Walk to Hayward BART, then one train, no transfers.</div>' +
    '<div class="bstats"><div><b>12 min</b><span>walk to BART</span></div><div><b>~32 min</b><span>train to SF</span></div><div><b>~$5</b><span>each way</span></div></div>' +
    '<div class="bseg" role="group" aria-label="Zoom the map"><button type="button" data-z="all" aria-pressed="true">Whole trip</button><button type="button" data-z="walk" aria-pressed="false">The walk</button><button type="button" data-z="sf" aria-pressed="false">Downtown SF</button></div>' +
    '<div class="fmap bmap" id="bmap" role="region" aria-label="Map: walking route from the house to Hayward BART, then the Green line to downtown San Francisco"></div>' +
    '<div class="blegend"><span class="lw">Walking route</span><span class="lg">Green line</span></div>' +
    '<div class="fsec"><h3>How it works</h3><div class="bsteps">' +
      step(1, 'Walk to Hayward BART', 'About 12 minutes (half a mile) from the house. The map shows the route.') +
      step(2, 'Tap in at the gate', 'Tap a Clipper card or your phone or credit card (Apple Pay or Google Pay) on the reader. Everyone needs their own tap.') +
      step(3, 'Ride the Green line', 'Take the train toward <b>Daly City</b>. It’s 7 stops and about 32 minutes to Embarcadero, the first stop in San Francisco.') +
      step(4, 'Hop off downtown', 'Embarcadero for the waterfront, Montgomery for the Financial District, Powell for Union Square and the cable cars.') +
    '</div></div>' +
    '<div class="fsec"><h3>Our stops by BART</h3><div class="bstops">' +
      '<div><i style="--c:var(--gold)">FRI</i><b>Dinner cruise</b><span>Get off at <strong>Embarcadero</strong>. Pier 3 is about a 5-minute walk.</span></div>' +
      '<div><i style="--c:var(--teal)">SAT</i><b>Cable car</b><span>Get off at <strong>Powell</strong>. The cable car turnaround is right outside.</span></div>' +
      '<div><i style="--c:var(--teal)">SAT</i><b>Chinatown dinner</b><span>Get off at <strong>Montgomery</strong>, about a 10-minute walk up to Grant Avenue.</span></div>' +
      '<div><i style="--c:#FF9FBE">SUN</i><b>Ferry Building</b><span>Get off at <strong>Embarcadero</strong>. It’s across the street.</span></div>' +
    '</div></div>' +
    '<div class="fsec bwarn"><h3>Coming home after 9 PM</h3><p>The Green line stops running around <b>9 PM</b>. Friday’s cruise ends at 9:30, so the ride home looks like this:</p>' +
      '<div class="bsteps">' + step('A', 'Board a Dublin/Pleasanton train', 'From Embarcadero, ride the Blue line to <b>Bay Fair</b>.') +
      step('B', 'Switch at Bay Fair', 'Cross the platform to a <b>Berryessa</b> train. Hayward is the next stop.') + '</div>' +
      '<p class="bsmall">BART runs until about midnight. The BART app shows live times.</p></div>' +
    '<div class="fsec"><h3>Good to know</h3><div class="bfacts">' +
      '<div><b>Kids</b><span>4 and under ride free. Ages 5–18 ride half price with a Youth Clipper card.</span></div>' +
      '<div><b>Fare</b><span>About $5 per adult each way, charged when you tap out. Tap the same card or phone you tapped in with.</span></div>' +
      '<div><b>Sundays</b><span>BART sometimes pauses the Green line for track work on Sundays. Check the BART app that morning.</span></div>' +
      '<div><b>Stick together</b><span>Trains come every 15–20 minutes, so if the group gets split, wait for everyone at the station you get off at.</span></div>' +
    '</div></div>' +
    '<div class="btnrow" style="margin-top:22px"><a class="btn" href="https://www.bart.gov/schedules/trip-planner" target="_blank" rel="noopener">BART trip planner</a><a class="btn ghost" href="https://www.bart.gov/stations/hayw" target="_blank" rel="noopener">Hayward station</a></div>' +
    '<div class="fback"><button class="fx" id="bClose2" type="button">&#10005; Back to the trip</button></div>' +
    '</div>';
  document.body.appendChild(sheet);

  let map, raf, bounds = {};
  const along = (path, p) => { const i = p * (path.length - 1), a = Math.floor(i), b = Math.min(a + 1, path.length - 1), f = i - a; return [path[a][0] + (path[b][0] - path[a][0]) * f, path[a][1] + (path[b][1] - path[a][1]) * f]; };
  // even out a path so the train/walker move at a steady speed
  function resample(pts, n) {
    const d = [0]; for (let i = 1; i < pts.length; i++) d.push(d[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], (pts[i][1] - pts[i - 1][1]) * .79));
    const out = []; let j = 0;
    for (let k = 0; k <= n; k++) { const t = d[d.length - 1] * k / n; while (j < d.length - 2 && d[j + 1] < t) j++; const f = (t - d[j]) / ((d[j + 1] - d[j]) || 1); out.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * f, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * f]); }
    return out;
  }
  function draw() {
    const L = window.L; if (!L) return;
    if (!map) {
      map = L.map('bmap', { zoomControl: false, zoomSnap: 0.25 }).setView([37.73, -122.24], 10);
      L.tileLayer('https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png' + (C.cartoKey ? '?key=' + encodeURIComponent(C.cartoKey) : ''), {
        maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);
      L.control.zoom({ position: 'topright' }).addTo(map);
      const zc = () => { const z = map.getZoom(); const el = map.getContainer(); el.classList.toggle('zlow', z < 12); el.classList.toggle('zmid', z < 13.5); };
      map.on('zoomend', zc);
      const line = ST.map(s => [s[1], s[2]]);
      L.polyline(line, { color: '#fff', weight: 11, opacity: .95, interactive: false }).addTo(map);
      L.polyline(line, { color: GREEN, weight: 7, opacity: 1, interactive: false }).addTo(map);
      L.polyline(WALK, { color: '#120B27', weight: 6, opacity: .25, interactive: false }).addTo(map);
      L.polyline(WALK, { color: '#FF8A66', weight: 4, opacity: 1, dashArray: '2 8', lineCap: 'round', className: 'fdash', interactive: false }).addTo(map);
      ST.forEach(s => {
        const big = s[3], cls = (big ? ' big' : '') + (big === 'sf' ? ' left' : '') + (s[0] === 'West Oakland' ? ' key' : ' minor') + (s[0] === 'Montgomery' ? ' tiny' : '');
        L.marker([s[1], s[2]], { icon: L.divIcon({ className: '', html: '<div class="bst' + cls + '"><i></i><b>' + esc(s[0]) + '</b></div>', iconSize: [14, 14], iconAnchor: [7, 7] }), title: s[0] + ' BART', keyboard: false }).addTo(map);
      });
      L.marker([37.7955, -122.4035], { icon: L.divIcon({ className: '', html: '<div class="bdt">Downtown SF</div>', iconSize: [96, 22], iconAnchor: [48, 34] }), interactive: false, keyboard: false }).addTo(map);
      L.marker(HOME, { icon: L.divIcon({ className: '', html: '<div class="fart house bhouse"><div class="homepin"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3z"/></svg></div><b>Our place</b></div>', iconSize: [60, 60], iconAnchor: [30, 19] }), title: 'Our place', zIndexOffset: 600 }).addTo(map);
      const walkPath = resample(WALK, 120), railPath = resample(line, 400);
      const walker = L.marker(walkPath[0], { icon: L.divIcon({ className: '', html: '<div class="bwalker">' + walkerSvg + '</div>', iconSize: [26, 26], iconAnchor: [13, 13] }), interactive: false, zIndexOffset: 900 }).addTo(map);
      const train = L.marker(railPath[0], { icon: L.divIcon({ className: '', html: '<div class="btrain">' + trainSvg + '</div>', iconSize: [52, 22], iconAnchor: [26, 11] }), interactive: false, zIndexOffset: 900 }).addTo(map);
      bounds = { all: L.latLngBounds([HOME].concat(line)), walk: L.latLngBounds(WALK.concat([[ST[0][1], ST[0][2]]])), sf: L.latLngBounds(line.slice(7).concat([[37.7955, -122.3937], [37.7849, -122.4078]])) };
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, t0 = performance.now();
      (function tick(now) {
        const t = Math.max(0, (now - t0) / 1000);
        walker.setLatLng(along(walkPath, reduce ? .5 : (t / 6) % 1));
        const p = reduce ? .5 : ((t / 9) % 1);
        train.setLatLng(along(railPath, p));
        if (sheet.classList.contains('open')) raf = requestAnimationFrame(tick);
      })(t0);
    }
    zoom('all');
  }
  function zoom(k) {
    sheet.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.z === k)));
    if (map && bounds[k]) { const pad = k === 'walk' ? { paddingTopLeft: [40, 60], paddingBottomRight: [40, 40] } : k === 'sf' ? { paddingTopLeft: [90, 50], paddingBottomRight: [50, 50] } : { paddingTopLeft: [30, 40], paddingBottomRight: [50, 50] }; if (k === 'all' && !zoom.done) { map.fitBounds(bounds[k], pad); zoom.done = true; map.fire('zoomend'); } else map.flyToBounds(bounds[k], Object.assign({ duration: .8 }, pad)); }
  }
  sheet.querySelector('.bseg').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) zoom(b.dataset.z); });

  let lastFocus;
  function open() {
    lastFocus = document.activeElement; sheet.classList.add('open'); document.body.classList.add('fopen');
    if (location.hash !== '#bart') history.replaceState(null, '', location.pathname + location.search + '#bart');
    setTimeout(() => { if (map) { cancelAnimationFrame(raf); map.remove(); map = null; } zoom.done = false; draw(); document.getElementById('bClose').focus(); }, 480);
  }
  function close() {
    sheet.classList.remove('open'); document.body.classList.remove('fopen'); cancelAnimationFrame(raf);
    if (location.hash === '#bart') history.replaceState(null, '', location.pathname + location.search);
    lastFocus && lastFocus.focus && lastFocus.focus();
  }
  window.cousinsOpenBart = open;
  const btn = document.getElementById('bartBtn'); if (btn) btn.addEventListener('click', open);
  document.getElementById('bClose').addEventListener('click', close);
  document.getElementById('bClose2').addEventListener('click', close);
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) close(); }, true);
  sheet.addEventListener('keydown', e => e.stopPropagation());
  if (location.hash === '#bart') open();
})();
