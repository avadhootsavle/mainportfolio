const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches;
const details = {
  code: {
    tag: 'THE COMPUTER', title: 'Where ideas become real.',
    copy: 'I’m a full-stack web developer. I enjoy connecting interfaces to the backend logic that makes them useful. My GitHub is the place to explore my code and ongoing work.',
    link: 'https://github.com/avadhootsavle', cta: 'Explore my GitHub',
  },
  wins: {
    tag: 'THE TROPHY ARCHIVE', title: 'Built together. Won together.',
    copy: 'Loading the hackathon archive…', link: '#wins', cta: 'See the scoreboard',
  },
  security: {
    tag: 'THE NOTEBOOK', title: 'Still asking “what if?”',
    copy: 'I’ve completed an ethical hacking course and am currently learning advanced cybersecurity. This notebook represents the questions I’m exploring: how systems work, where assumptions fail, and how to build more securely.',
    link: '#about', cta: 'Meet the human',
  },
};
const dialog = document.querySelector('#detail');
function openDeskDetail(key) {
  const detail = details[key];
  if (!detail || !dialog) return;
  document.querySelector('#detail-tag').textContent = detail.tag;
  document.querySelector('#detail-title').textContent = detail.title;
  document.querySelector('#detail-copy').textContent = detail.copy;
  const link = document.querySelector('#detail-link');
  link.href = detail.link;
  link.textContent = detail.cta;
  if (detail.link.startsWith('https')) {
    link.target = '_blank'; link.rel = 'noopener';
  } else {
    link.removeAttribute('target'); link.removeAttribute('rel');
  }
  dialog.setAttribute('aria-labelledby', 'detail-title');
  if (!dialog.open) dialog.showModal();
}
window.openDeskDetail = openDeskDetail;
dialog?.querySelector('.close')?.addEventListener('click', () => dialog.close());
document.querySelector('#detail-link')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});

const replies = {
  help: 'Available commands: whoami, skills, wins, learning, github, linkedin, clear. Try one!',
  whoami: 'Avadhoot Savle. Full-stack web developer, hackathon teammate, and endlessly curious human.',
  skills: 'Full-stack web development • Coding & problem-solving • Team hackathon building • Ethical hacking coursework',
  wins: 'Loading the hackathon archive…',
  learning: 'Currently exploring advanced cybersecurity after completing an ethical hacking course.',
  github: 'Explore my code: https://github.com/avadhootsavle',
  linkedin: 'Let’s connect: https://www.linkedin.com/in/avadhootsavle/',
};
window.deskReply = command => replies[command] || `Command not found: ${command}. Type help.`;
// Load portfolio data separately from WebGL so the text experience still works
// when graphics initialization fails or the browser cannot create a context.
window.portfolioWinsReady = import('./wins.js').then(({ wins, winSummary }) => {
  window.portfolioWins = wins;
  replies.wins = winSummary(wins);
  details.wins.title = `${wins.length} ${wins.length === 1 ? 'win' : 'wins'}. One great team.`;
  details.wins.copy = `${winSummary(wins)} We’ve also won coding competitions, and we’re continuing to participate in hackathons.`;
  document.querySelectorAll('[data-win-count]').forEach(node => { node.textContent = String(wins.length); });
  document.querySelectorAll('[data-win-count-padded]').forEach(node => { node.textContent = String(wins.length).padStart(2, '0'); });
  return wins;
}).catch(error => {
  replies.wins = 'The hackathon archive is temporarily unavailable. Please reload to try again.';
  details.wins.copy = replies.wins;
  console.warn('Could not load hackathon data:', error);
  return [];
});

const output = document.querySelector('#terminal-output');
const input = document.querySelector('#command');
function runCommand(raw) {
  const command = raw.trim().toLowerCase();
  if (!command || !output) return;
  if (command === 'clear') { output.replaceChildren(); return; }
  const line = document.createElement('p');
  const prompt = document.createElement('b');
  prompt.textContent = `visitor ~ % ${raw.trim()}`;
  line.append(prompt, document.createElement('br'));
  if (command === 'github' || command === 'linkedin') {
    const link = document.createElement('a');
    link.href = command === 'github' ? 'https://github.com/avadhootsavle' : 'https://www.linkedin.com/in/avadhootsavle/';
    link.target = '_blank'; link.rel = 'noopener';
    link.textContent = replies[command];
    link.style.textDecoration = 'underline';
    line.append(link);
  } else {
    line.append(document.createTextNode(window.deskReply(command)));
  }
  output.append(line);
  while (output.children.length > 20) output.firstElementChild.remove();
  output.scrollTop = output.scrollHeight;
}
document.querySelector('#terminal-form')?.addEventListener('submit', event => {
  event.preventDefault(); runCommand(input.value); input.value = '';
});
document.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => runCommand(button.dataset.command)));
document.querySelector('#clear-terminal')?.addEventListener('click', () => output.replaceChildren());

let celebrationTimer;
document.querySelector('#celebrate')?.addEventListener('click', event => {
  const button = event.currentTarget, layer = document.querySelector('#confetti');
  layer.replaceChildren();
  const original = button.dataset.originalLabel || button.innerHTML;
  button.dataset.originalLabel = original;
  button.textContent = 'Big wins. Bigger team energy!';
  clearTimeout(celebrationTimer);
  celebrationTimer = setTimeout(() => { button.innerHTML = original; layer.replaceChildren(); }, 3500);
  if (reduced.matches || paused) return;
  for (let i = 0; i < 55; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = ['#f5b66b', '#80d6e8', '#d5deea', '#bd8f54'][i % 4];
    piece.style.setProperty('--drift', `${Math.random() * 300 - 150}px`);
    piece.style.animationDelay = `${Math.random() * .5}s`;
    layer.append(piece);
  }
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
