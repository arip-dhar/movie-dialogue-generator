// =========================================
//  AI Movie Dialogue Studio — app.js
//  API: Groq (FREE — no credit card needed)
//  Model: llama-3.3-70b-versatile
// =========================================

// 🔑 PASTE YOUR FREE GROQ API KEY HERE:
const GROQ_API_KEY = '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';
// Get your FREE key at: https://console.groq.com
// Steps: Sign up → API Keys → Create Key → paste it above

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

// ---------- Data ----------
const GENRES = [
  'Noir', 'Thriller', 'Romance', 'Sci-Fi',
  'Drama', 'Comedy', 'Horror', 'Western', 'Fantasy', 'Historical'
];

const TONES = [
  { icon: '😤', label: 'Tense' },
  { icon: '💔', label: 'Heartbreaking' },
  { icon: '😏', label: 'Sardonic' },
  { icon: '🔥', label: 'Passionate' },
  { icon: '🌧️', label: 'Melancholic' },
  { icon: '😂', label: 'Comedic' },
  { icon: '🧊', label: 'Ice-cold' },
  { icon: '✨', label: 'Whimsical' },
  { icon: '💀', label: 'Ominous' },
  { icon: '🤝', label: 'Reconciling' },
];

const INSPIRATIONS = [
  {
    label: 'Final Confrontation',
    charA: 'A disgraced soldier',
    charB: 'His former commanding officer',
    setting: 'Ruins of a bombed-out city',
    objective: 'The soldier demands answers about the mission that destroyed his entire unit'
  },
  {
    label: 'Last Goodbye',
    charA: 'A time traveler',
    charB: 'The woman he loves',
    setting: 'A train platform, 1943',
    objective: 'He must leave without explaining why he can never return'
  },
  {
    label: 'The Heist',
    charA: 'A master thief',
    charB: 'Her reluctant accomplice',
    setting: 'A museum rooftop at 3am',
    objective: 'Last-minute nerves threaten to derail the most important job of their lives'
  },
  {
    label: 'Interrogation',
    charA: 'A hardboiled detective',
    charB: 'A slippery witness',
    setting: 'A dimly lit precinct room',
    objective: "The detective tries to break the witness's carefully rehearsed story"
  },
  {
    label: 'Unlikely Alliance',
    charA: 'A rebel leader',
    charB: 'An empire general',
    setting: 'A neutral zone cantina',
    objective: 'They must set aside hatred to stop a threat that will destroy them both'
  },
  {
    label: 'The Confession',
    charA: 'A dying patriarch',
    charB: 'The child he abandoned',
    setting: 'A hospital room at dawn',
    objective: 'He finally confesses the truth about why he left — forty years too late'
  },
];

// ---------- State ----------
let selectedGenre    = 'Noir';
let selectedTone     = 'Tense';
let sceneCount       = 0;
let lastDialogueText = '';

// ---------- Init ----------
document.addEventListener("mousemove", e => {
  document.body.style.setProperty('--x', e.clientX + 'px');
  document.body.style.setProperty('--y', e.clientY + 'px');
});
document.addEventListener('DOMContentLoaded', () => {
  // Create floating glow orbs
function createOrbs() {
  const bg = document.querySelector('.bg-animation');
  for (let i = 0; i < 6; i++) {
    const orb = document.createElement('span');
    orb.style.width = orb.style.height = (80 + Math.random() * 120) + 'px';
    orb.style.top = Math.random() * 100 + '%';
    orb.style.left = Math.random() * 100 + '%';
    orb.style.animationDelay = (Math.random() * 10) + 's';
    bg.appendChild(orb);
  }
}

createOrbs();
  buildHoles();
  buildGenres();
  buildTones();
  buildInspirations();
});

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 30;
});

function animateParallax() {
  const layer = document.getElementById("parallaxLayer");
  if (layer) {
    currentX += (mouseX - currentX) * 0.05;
    currentY += (mouseY - currentY) * 0.05;
    layer.style.transform = `translate(${currentX}px, ${currentY}px)`;
  }
  requestAnimationFrame(animateParallax);
}

animateParallax();
// ---------- Filmstrip Holes ----------
function buildHoles() {
  const el = document.getElementById('holes');
  for (let i = 0; i < 60; i++) {
    const h = document.createElement('div');
    h.className = 'hole';
    el.appendChild(h);
  }
}

// ---------- Genre Pills ----------
function buildGenres() {
  const el = document.getElementById('genrePills');
  GENRES.forEach(g => {
    const p = document.createElement('div');
    p.className = 'pill' + (g === selectedGenre ? ' active' : '');
    p.textContent = g;
    p.onclick = () => {
      selectedGenre = g;
      document.querySelectorAll('.pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
    };
    el.appendChild(p);
  });
}

// ---------- Tone Cards ----------
function buildTones() {
  const el = document.getElementById('toneGrid');
  TONES.forEach(t => {
    const c = document.createElement('div');
    c.className = 'tone-card' + (t.label === selectedTone ? ' active' : '');
    c.innerHTML = `<div class="t-icon">${t.icon}</div><div class="t-label">${t.label}</div>`;
    c.onclick = () => {
      selectedTone = t.label;
      document.querySelectorAll('.tone-card').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
    };
    el.appendChild(c);
  });
}

// ---------- Inspiration Chips ----------
function buildInspirations() {
  const el = document.getElementById('inspoStrip');
  INSPIRATIONS.forEach(ins => {
    const chip = document.createElement('div');
    chip.className = 'inspo-chip';
    chip.textContent = '✦ ' + ins.label;
    chip.onclick = () => {
      document.getElementById('charA').value     = ins.charA;
      document.getElementById('charB').value     = ins.charB;
      document.getElementById('setting').value   = ins.setting;
      document.getElementById('objective').value = ins.objective;
    };
    el.appendChild(chip);
  });
}

// ---------- Generate Dialogue ----------
async function generateDialogue() {

  if (!GROQ_API_KEY || GROQ_API_KEY === 'YOUR_GROQ_API_KEY_HERE') {
    showError('Open app.js and replace YOUR_GROQ_API_KEY_HERE with your free key from console.groq.com');
    return;
  }

  const charA     = document.getElementById('charA').value.trim()     || 'Character A';
  const charB     = document.getElementById('charB').value.trim()     || 'Character B';
  const setting   = document.getElementById('setting').value.trim()   || 'An unspecified location';
  const objective = document.getElementById('objective').value.trim() || 'A dramatic confrontation';
  const length    = document.getElementById('length').value;
  const style     = document.getElementById('style').value;

  const lengthMap = {
    short:  '4-6 lines of dialogue',
    medium: '8-12 lines of dialogue',
    long:   '15-20 lines of dialogue',
  };
  const styleMap = {
    cinematic:    'elevated cinematic prose',
    naturalistic: 'raw naturalistic speech',
    sharp:        'sharp witty repartee',
    poetic:       'poetic lyrical language',
    minimalist:   'minimalist sparse dialogue',
  };

  const prompt = `You are a master screenplay writer. Write a ${selectedGenre} movie dialogue scene with the following details:

CHARACTERS:
- Character A: ${charA}
- Character B: ${charB}

SETTING: ${setting}

SCENE OBJECTIVE: ${objective}

TONE: ${selectedTone}
LENGTH: ${lengthMap[length]}
LANGUAGE STYLE: ${styleMap[style]}

Format the dialogue EXACTLY like this screenplay format:

[ACTION: brief scene description]

CHARACTER A NAME
Their dialogue line here.

CHARACTER B NAME
Their response here.

[ACTION: optional action beat]

Continue alternating. Use shortened ALL-CAPS versions of the character descriptions as names (2-3 words max).
Make it feel genuinely cinematic — subtext, tension, and character voice should shine through.
End with a powerful final line or beat that resonates.`;

  // UI — loading state
  const btn = document.getElementById('generateBtn');
  btn.disabled = true;
  btn.innerHTML = '<span class="reel-spinner small"></span> Writing your scene...';

  document.getElementById('metaBar').style.display = 'none';
  document.getElementById('outputArea').innerHTML = `
    <div class="loading-reel">
      <div class="reel-spinner"></div>
      <div class="loading-text">The AI is setting the scene...</div>
    </div>`;

  try {
    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'You are a master Hollywood screenplay writer. Write vivid, cinematic, emotionally resonant dialogue scenes in proper screenplay format.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.9,
        max_tokens: 1200,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || '';

    if (!text) throw new Error('No dialogue returned. Please try again.');

    lastDialogueText = text;
    sceneCount++;

    // Display with typewriter effect
    const area = document.getElementById('outputArea');
    area.innerHTML = `<div class="streaming-text" id="streamText"></div>`;
    const streamEl = document.getElementById('streamText');

    let i = 0;
    function typeNext() {
      if (i < text.length) {
        streamEl.textContent += text[i];
        i++;
        setTimeout(typeNext, 8);
      }
    }
    typeNext();

    // Scene counter dots
    const counter = document.getElementById('sceneCounter');
    counter.innerHTML = Array.from({ length: Math.min(sceneCount, 8) }, (_, idx) =>
      `<div class="history-dot${idx === Math.min(sceneCount, 8) - 1 ? ' active' : ''}"></div>`
    ).join('');

    // Meta tags
    const metaBar  = document.getElementById('metaBar');
    const metaTags = document.getElementById('metaTags');
    metaTags.innerHTML = [
      `<span class="meta-tag">🎬 ${selectedGenre}</span>`,
      `<span class="meta-tag">🎭 ${selectedTone}</span>`,
      `<span class="meta-tag">✍️ ${styleMap[style].split(' ')[0]}</span>`,
      `<span class="meta-tag">📄 Scene ${sceneCount}</span>`,
    ].join('');
    metaBar.style.display = 'flex';

  } catch (err) {
    showError(`Could not generate dialogue: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span>🎬</span> Generate Scene Dialogue';
  }
}

// ---------- Copy ----------
function copyDialogue() {
  if (!lastDialogueText) return;
  navigator.clipboard.writeText(lastDialogueText).then(() => {
    const btn = document.getElementById('copyBtn');
    btn.textContent = '✓ Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy Scene';
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ---------- Error Helper ----------
function showError(msg) {
  document.getElementById('outputArea').innerHTML = `
    <div class="error-msg">⚠️ ${msg}</div>
    <div class="output-placeholder">
      <div class="ph-icon">🎭</div>
      <p>Ready when you are</p>
    </div>`;
}
