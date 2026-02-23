// ---- TILES ----
const tileGridEl=document.getElementById('tileGrid'),feedEl=document.getElementById('feedTicker'),scoresEl=document.getElementById('scoreBoard');
const TILES=60;
for(let i=0;i<TILES;i++){const t=document.createElement('div');t.className='tile';const img=document.createElement('img');img.style.cssText='display:block;width:100%;height:100%;object-fit:cover;';img.draggable=false;t.appendChild(img);tileGridEl.appendChild(t);}

// Load random satellite imagery from ArcGIS World Imagery (free, no API key required)
(function(){
  // Random interesting locations around the world
  const locations = [
    { lat: 48.8584, lon: 2.2945, name: 'Paris' },
    { lat: 40.6892, lon: -74.0445, name: 'NYC' },
    { lat: 35.6762, lon: 139.6503, name: 'Tokyo' },
    { lat: -33.8568, lon: 151.2153, name: 'Sydney' },
    { lat: 51.5014, lon: -0.1419, name: 'London' },
    { lat: 37.7749, lon: -122.4194, name: 'San Francisco' },
    { lat: -22.9068, lon: -43.1729, name: 'Rio' },
    { lat: 25.2048, lon: 55.2708, name: 'Dubai' },
    { lat: 1.3521, lon: 103.8198, name: 'Singapore' },
    { lat: 52.5200, lon: 13.4050, name: 'Berlin' },
    { lat: 41.9028, lon: 12.4964, name: 'Rome' },
    { lat: 55.7558, lon: 37.6173, name: 'Moscow' },
    { lat: 31.2304, lon: 121.4737, name: 'Shanghai' },
    { lat: -34.6037, lon: -58.3816, name: 'Buenos Aires' },
    { lat: 19.4326, lon: -99.1332, name: 'Mexico City' },
    { lat: 30.0444, lon: 31.2357, name: 'Cairo' },
    { lat: 28.6139, lon: 77.2090, name: 'Delhi' },
    { lat: 35.6895, lon: 51.3890, name: 'Tehran' },
    { lat: -1.2921, lon: 36.8219, name: 'Nairobi' },
    { lat: 59.3293, lon: 18.0686, name: 'Stockholm' }
  ];

  // Pick a random location
  const loc = locations[Math.floor(Math.random() * locations.length)];

  // Add some random offset to show different areas near the city
  const latOffset = (Math.random() - 0.5) * 0.1;
  const lonOffset = (Math.random() - 0.5) * 0.1;
  const lat = loc.lat + latOffset;
  const lon = loc.lon + lonOffset;

  // Update HUD with location info
  document.getElementById('hudLat').textContent = 'LAT: ' + lat.toFixed(4);
  document.getElementById('hudLon').textContent = 'LON: ' + lon.toFixed(4);
  document.getElementById('hudTile').textContent = loc.name.toUpperCase();

  // Convert lat/lon to tile coordinates
  const zoom = 15;
  function latLonToTile(lat, lon, zoom) {
    const n = Math.pow(2, zoom);
    const x = Math.floor((lon + 180) / 360 * n);
    const latRad = lat * Math.PI / 180;
    const y = Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n);
    return { x: x, y: y };
  }

  const centerTile = latLonToTile(lat, lon, zoom);
  const cols = 10, rows = 6;
  const startX = centerTile.x - Math.floor(cols / 2);
  const startY = centerTile.y - Math.floor(rows / 2);

  const tileImgs = tileGridEl.querySelectorAll('.tile img');
  let loadedCount = 0;

  tileImgs.forEach(function(img, idx) {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const tileX = startX + col;
    const tileY = startY + row;

    // ArcGIS World Imagery tile URL
    const url = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/' + zoom + '/' + tileY + '/' + tileX;

    img.crossOrigin = 'anonymous';
    img.onload = function() {
      loadedCount++;
      if (loadedCount === TILES) {
        document.getElementById('hudStatus').textContent = 'STATUS: ONLINE';
      }
    };
    img.onerror = function() {
      // Fallback: generate procedural satellite-like texture
      var c = document.createElement('canvas');
      c.width = 80; c.height = 80;
      var ctx = c.getContext('2d');
      var hues = [120, 90, 140, 30, 200];
      var h = hues[idx % 5];
      var l = 15 + Math.random() * 20;
      ctx.fillStyle = 'hsl(' + h + ', 35%, ' + l + '%)';
      ctx.fillRect(0, 0, 80, 80);
      for (var n = 0; n < 30; n++) {
        ctx.fillStyle = 'hsla(' + (h + Math.random() * 30 - 15) + ', 40%, ' + (l + Math.random() * 12) + '%, 0.4)';
        ctx.fillRect(Math.random() * 80, Math.random() * 80, Math.random() * 20 + 5, Math.random() * 20 + 5);
      }
      img.src = c.toDataURL();
    };
    img.src = url;
  });
})();

var allTiles = tileGridEl.querySelectorAll('.tile');
var tileClasses = ['active', 'classified', 'detected'];
function animateTiles() {
  var idx = Math.floor(Math.random() * TILES);
  var cls = tileClasses[Math.floor(Math.random() * 3)];
  allTiles[idx].classList.add('active');
  setTimeout(function() {
    allTiles[idx].classList.remove('active');
    allTiles[idx].classList.add(cls === 'active' ? 'classified' : cls);
    setTimeout(function() {
      allTiles[idx].className = 'tile';
    }, 2500);
  }, 1200);
}
setInterval(animateTiles, 500);

// ---- MINERS ----
var minerRing = document.getElementById('minerRing');
var MINERS = 16;
var minerNames = ['ATLAS', 'NOVA', 'ORION', 'HELIOS', 'VEGA', 'PULSE', 'NEXUS', 'DRIFT', 'ECHO', 'APEX', 'ZERO', 'FLUX', 'LYRA', 'CREST', 'BOLT', 'SHARD'];
var minerNodes = [];
for (var i = 0; i < MINERS; i++) {
  var node = document.createElement('div');
  node.className = 'miner-node';
  node.style.animationDelay = (i * 0.2) + 's';
  minerRing.appendChild(node);
  var lbl = document.createElement('div');
  lbl.className = 'miner-label';
  lbl.textContent = minerNames[i];
  minerRing.appendChild(lbl);
  var line = document.createElement('div');
  line.className = 'miner-line';
  minerRing.appendChild(line);
  minerNodes.push({ node: node, lbl: lbl, line: line, angle: (i / MINERS) * Math.PI * 2 - Math.PI / 2 });
}

function layoutMiners() {
  var sec = document.getElementById('vizSection');
  var w = sec.offsetWidth, h = sec.offsetHeight;
  var cx = w / 2, cy = h / 2;
  var rx = w * 0.42, ry = h * 0.4;
  minerNodes.forEach(function(m) {
    var x = cx + Math.cos(m.angle) * rx;
    var y = cy + Math.sin(m.angle) * ry;
    m.node.style.left = x + 'px';
    m.node.style.top = y + 'px';
    var lo = Math.cos(m.angle) > 0 ? 14 : -52;
    m.lbl.style.left = (x + lo) + 'px';
    m.lbl.style.top = (y - 3) + 'px';
    var dx = cx - x, dy = cy - y;
    var len = Math.sqrt(dx * dx + dy * dy);
    var ang = Math.atan2(dy, dx) * 180 / Math.PI;
    m.line.style.width = len + 'px';
    m.line.style.left = x + 'px';
    m.line.style.top = y + 'px';
    m.line.style.transform = 'rotate(' + ang + 'deg)';
  });
}
layoutMiners();
window.addEventListener('resize', layoutMiners);

// ---- FEED ----
var feedMsgs = [
  'T-{n} <span class="ok">CLASSIFIED</span> FOREST 0.{s}',
  '{m} <span class="acc">SCORED</span> IoU 0.{s}',
  'T-{n} <span class="ok">SEGMENTED</span> 0.{s}',
  'VALIDATOR <span class="ok">CONSENSUS</span> REACHED',
  '{m} <span class="acc">SCORED</span> F1 0.{s}',
  'T-{n} <span class="det">CHANGE</span> -{s}% NDVI',
  '{m} <span class="acc">EMISSION</span> +0.0{s} TAO'
];
var tileN = 4521;

function addFeedLine() {
  var msg = feedMsgs[Math.floor(Math.random() * feedMsgs.length)];
  msg = msg.replace('{n}', tileN++).replace('{m}', minerNames[Math.floor(Math.random() * MINERS)]).replace('{s}', String(80 + Math.floor(Math.random() * 18)));
  var el = document.createElement('div');
  el.className = 'feed-line';
  el.innerHTML = msg;
  feedEl.prepend(el);
  if (feedEl.children.length > 12) feedEl.removeChild(feedEl.lastChild);
}
setInterval(addFeedLine, 1200);
for (var j = 0; j < 6; j++) addFeedLine();

// Scores
minerNames.slice(0, 8).sort(function() { return Math.random() - 0.5; }).forEach(function(name) {
  var s = (0.78 + Math.random() * 0.2).toFixed(2);
  var p = ((s - 0.7) / 0.3 * 100);
  var r = document.createElement('div');
  r.className = 'score-row';
  r.innerHTML = '<span>' + name + '</span><div class="score-bar"><div class="score-fill" style="width:' + p + '%"></div></div><span class="score-val">' + s + '</span>';
  scoresEl.appendChild(r);
});

setInterval(function() {
  var fills = scoresEl.querySelectorAll('.score-fill');
  var vals = scoresEl.querySelectorAll('.score-val');
  fills.forEach(function(f, i) {
    var s = (0.78 + Math.random() * 0.2).toFixed(2);
    f.style.width = ((s - 0.7) / 0.3 * 100) + '%';
    vals[i].textContent = s;
  });
}, 4000);

// HUD updates
function updateHUD() {
  document.getElementById('hudMiners').textContent = 'MINERS: ' + (12 + Math.floor(Math.random() * 5));
  document.getElementById('hudThroughput').textContent = (2.1 + Math.random() * 0.8).toFixed(1) + ' TILES/MIN';
  var uptime = Math.floor(Date.now() / 1000) % 86400;
  var h = Math.floor(uptime / 3600);
  var m = Math.floor((uptime % 3600) / 60);
  document.getElementById('hudUptime').textContent = (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}
setInterval(updateHUD, 2500);
updateHUD();

// ---- REVEAL + COUNTER ----
document.querySelectorAll('.reveal').forEach(function(el) {
  new IntersectionObserver(function(es) {
    es.forEach(function(e) {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1 }).observe(el);
});

document.querySelectorAll('.stat-num[data-count]').forEach(function(el) {
  var counted = false;
  new IntersectionObserver(function(es) {
    if (es[0].isIntersecting && !counted) {
      counted = true;
      var target = parseInt(el.dataset.count);
      var cur = 0;
      var step = Math.max(1, Math.floor(target / 40));
      var iv = setInterval(function() {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(iv); }
        el.textContent = cur;
      }, 30);
    }
  }, { threshold: 0.5 }).observe(el);
});

// ---- GLOBE SECTION ----
(function() {
  var canvas = document.getElementById('sphereCanvas');
  var ctx = canvas.getContext('2d');
  var W, H, cx, cy, R;

  function resize() {
    var sec = document.getElementById('sphereSection');
    W = canvas.width = sec.offsetWidth;
    H = canvas.height = sec.offsetHeight;
    cx = W / 2;
    cy = H / 2;
    R = Math.min(W, H) * 0.35;
  }
  resize();
  window.addEventListener('resize', resize);

  var rot = 0, dragging = false, lastX = 0, autoRotate = true;
  canvas.addEventListener('mousedown', function(e) { dragging = true; lastX = e.clientX; autoRotate = false; });
  window.addEventListener('mouseup', function() { dragging = false; setTimeout(function() { autoRotate = true; }, 2000); });
  window.addEventListener('mousemove', function(e) { if (dragging) { rot += (e.clientX - lastX) * 0.003; lastX = e.clientX; } });

  var points = [];
  for (var i = 0; i < 800; i++) {
    var lat = (Math.random() - 0.5) * Math.PI;
    var lon = Math.random() * Math.PI * 2;
    points.push({ lat: lat, lon: lon, s: Math.random() * 0.7 + 0.3 });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Glow
    var grd = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.5);
    grd.addColorStop(0, 'rgba(196,90,26,0.08)');
    grd.addColorStop(0.5, 'rgba(26,107,154,0.04)');
    grd.addColorStop(1, 'transparent');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    // Globe outline
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(194,166,125,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Grid lines
    ctx.strokeStyle = 'rgba(26,107,154,0.06)';
    for (var i = 0; i < 6; i++) {
      var latLine = (i / 5 - 0.5) * Math.PI * 0.9;
      var y = cy + Math.sin(latLine) * R;
      var rAtLat = Math.cos(latLine) * R;
      if (rAtLat > 0) {
        ctx.beginPath();
        ctx.ellipse(cx, y, rAtLat, rAtLat * 0.15, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Meridians
    for (var i = 0; i < 8; i++) {
      var lon = i / 8 * Math.PI + rot;
      ctx.beginPath();
      for (var j = 0; j <= 32; j++) {
        var lat = (j / 32 - 0.5) * Math.PI;
        var x = cx + Math.cos(lat) * Math.sin(lon) * R;
        var y = cy + Math.sin(lat) * R;
        var z = Math.cos(lat) * Math.cos(lon);
        if (z > 0) {
          if (j === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
    }

    // Points
    points.forEach(function(p) {
      var x = cx + Math.cos(p.lat) * Math.sin(p.lon + rot) * R;
      var y = cy + Math.sin(p.lat) * R;
      var z = Math.cos(p.lat) * Math.cos(p.lon + rot);
      if (z > 0) {
        ctx.globalAlpha = z * 0.6 * p.s;
        ctx.fillStyle = '#c45a1a';
        ctx.beginPath();
        ctx.arc(x, y, p.s * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;

    if (autoRotate) rot += 0.001;
    requestAnimationFrame(draw);
  }
  draw();
})();
