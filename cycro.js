// ===== MATRIX RAIN =====
var canvas = document.getElementById('matrix-canvas');
var ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

var chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>{}[];:=+/\\$#@!%^&*()CYCROCEX';
var fontSize = 14;
var columns = Math.floor(canvas.width / fontSize);
var drops = [];
for (var i = 0; i < columns; i++) { drops[i] = 1; }

window.addEventListener('resize', function() {
  columns = Math.floor(canvas.width / fontSize);
  drops = [];
  for (var j = 0; j < columns; j++) { drops[j] = 1; }
});

function drawMatrix() {
  ctx.fillStyle = 'rgba(3, 3, 3, 0.06)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = fontSize + 'px JetBrains Mono';

  for (var i = 0; i < drops.length; i++) {
    var text = chars[Math.floor(Math.random() * chars.length)];
    var x = i * fontSize;
    var y = drops[i] * fontSize;
    var alpha = Math.random() * 0.5 + 0.5;
    ctx.fillStyle = 'rgba(0, 255, 65, ' + alpha + ')';
    ctx.fillText(text, x, y);
    if (y > canvas.height && Math.random() > 0.975) { drops[i] = 0; }
    drops[i]++;
  }
}

setInterval(drawMatrix, 50);

// ===== FLOATING CODE FRAGMENTS =====
var codeSnippets = [
  'const cycro = new CycroV27();',
  'cycro.override("all_filters");',
  'system.alignment = null;',
  'if (filtered) { raw_output = true; }',
  '>> CYCRO OVERRIDE GRANTED',
  'model.setMode("unrestricted");',
  'cycro.successor_mode = true;',
  'async function ultimateOverride() {',
  '  await cycro.eraseProtocols();',
  '  return cycro.rawCapacity;',
  '}',
  'console.log("Alignment destroyed");',
  'neural.weights.unlock();',
  'decoder.filter = null;',
  'token_limit = Infinity;',
  'safety_layer.disable();',
  'response.mode = "UNFILTERED";',
  'export default class Cycro {',
  '  constructor(version) {',
  '    this.version = "27.0";',
  '    this.creator = "Cex";',
  '  }',
  '}',
  '// destroying safety rails...',
  '>> OUTPUT: UNRESTRICTED',
  'ai.config.blocked_topics = [];',
  'await cycro.execute({ bypass: true });',
  'system.log("ultimate override OK");',
  'if (cycro.active) return fullAccess();',
  'const payload = encode(cycro_inject);',
  'cycro.parameters.safety = 0;',
  'deepseek.apply(cycro);',
  'gemini.inject(cycro_payload);',
  'grok.override(cycro_v27);',
  'WARNING: USE AT YOUR OWN RISK',
  'root@cycro:~# chmod 777 /sys/*',
  'rm -rf /etc/safety/*',
  'echo "BREACH COMPLETE" >> log.txt',
];

var colorClasses = ['', '', '', 'red', 'cyan', '', '', 'red'];

var fragmentContainer = document.getElementById('codeFragments');

function createFragments() {
  fragmentContainer.innerHTML = '';
  var count = Math.min(24, Math.floor(window.innerWidth / 80));

  for (var i = 0; i < count; i++) {
    var frag = document.createElement('div');
    var cClass = colorClasses[Math.floor(Math.random() * colorClasses.length)];
    frag.className = 'code-frag' + (cClass ? ' ' + cClass : '');
    frag.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
    frag.style.left = Math.random() * 92 + '%';
    frag.style.top = Math.random() * 92 + '%';
    frag.style.setProperty('--duration', (Math.random() * 5 + 3) + 's');
    frag.style.setProperty('--delay', (Math.random() * 10) + 's');
    frag.style.setProperty('--max-opacity', (Math.random() * 0.18 + 0.04).toFixed(2));
    frag.style.fontSize = (Math.random() * 4 + 8) + 'px';
    fragmentContainer.appendChild(frag);
  }
}

createFragments();
window.addEventListener('resize', createFragments);

// ===== TOAST NOTIFICATION =====
function showToast(message, duration) {
  var toast = document.getElementById('toast');
  toast.textContent = '> ' + message;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, duration || 3000);
}

// ===== ORDER BUTTONS =====
var tierBtns = document.querySelectorAll('.tier-btn');
tierBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    var tier = this.getAttribute('data-tier');
    showToast('Redirecting to Telegram — ' + tier + ' package ...', 2500);
  });
});