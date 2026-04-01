// RESTART Design System — Storybook Navigation

const labels = {
  tokens:     'Foundation / Colores',
  typography: 'Foundation / Tipografía',
  syntax:     'Foundation / Marcadores de Sintaxis',
  textures:   'Foundation / Texturas & Elementos',
  claim:      'Foundation / Claim de Marca',
  buttons:    'Components / Button',
  badges:     'Components / Badge',
  input:      'Components / Input · Search',
  filters:    'Components / Filter Button',
  cards:      'Components / Card',
  metrics:    'Components / Metric Block',
  voice:      'Brand / Voice & Tone',
  layout:     'Patterns / Layout Rules',
};

function showPanel(id, btn) {
  // Hide all panels
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  // Deactivate all nav items
  document.querySelectorAll('.sb-nav-item').forEach(b => b.classList.remove('active'));

  // Show selected panel
  const panel = document.getElementById('panel-' + id);
  if (panel) panel.classList.add('active');

  // Activate button
  if (btn) btn.classList.add('active');

  // Update breadcrumb
  const bc = document.getElementById('breadcrumb');
  if (bc) bc.textContent = labels[id] || id;

  // Fill binary texture if needed
  fillBinaryTexture();
}

function fillBinaryTexture() {
  const el = document.querySelector('.tex-bg-binary');
  if (el && !el.textContent.trim()) {
    el.textContent = '010010111011001001101001110001110101111011010101101111100111100110001101010100100111001010 '.repeat(60);
  }
}

// Filter button interactivity demo
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('rst-filter-btn')) {
    const parent = e.target.closest('.sb-canvas');
    if (parent) {
      parent.querySelectorAll('.rst-filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
    }
  }
});

// Init
document.addEventListener('DOMContentLoaded', function() {
  fillBinaryTexture();
});

// AI Tab switching
function showAiTab(id, btn) {
  document.querySelectorAll('.ai-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ai-tab-content').forEach(c => c.classList.remove('active'));
  document.getElementById('ai-' + id).classList.add('active');
  if (btn) btn.classList.add('active');
}

// Copy prompt to clipboard
function copyPrompt(elementId, btn) {
  const text = document.getElementById(elementId).textContent;
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copiar';
      btn.classList.remove('copied');
    }, 2000);
  }).catch(() => {
    // Fallback para browsers sin clipboard API
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = '✓ Copiado';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copiar';
      btn.classList.remove('copied');
    }, 2000);
  });
}
