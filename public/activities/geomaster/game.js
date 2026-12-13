const $ = (selector) => document.querySelector(selector);
const storageKey = 'geomaster-scores-v1';
let bank = [], round = [], difficulty = 'Easy', timer, active = false;
let scores = [];
try { scores = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (!Array.isArray(scores)) scores = []; }
catch { scores = []; }
function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
function renderScores() {
  $('#scores').replaceChildren();
  scores.slice(0, 10).forEach((entry) => $('#scores').append(element('li', `${entry.name} - ${entry.score}/5 - ${entry.difficulty}`)));
  if (!scores.length) $('#scores').append(element('li', 'No scores yet. Try a round!'));
  $('#clear').disabled = !scores.length;
}
function show(screen) {
  ['menu', 'game', 'result'].forEach((id) => { $('#' + id).hidden = id !== screen; });
}
function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
$('#setup').addEventListener('submit', (event) => {
  event.preventDefault();
  clearInterval(timer);
  difficulty = new FormData(event.currentTarget).get('difficulty');
  round = shuffled(bank.filter((q) => q.difficulty === difficulty)).slice(0, 5);
  $('#quiz').replaceChildren();
  round.forEach((question, index) => {
    const field = element('fieldset', '', 'question');
    field.append(element('legend', `${index + 1}. ${question.question}`));
    shuffled(question.choices).forEach((choice) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio'; input.name = `q${index}`; input.value = choice;
      label.append(input, document.createTextNode(choice));
      field.append(label);
    });
    $('#quiz').append(field);
  });
  const submit = element('button', 'Submit answers');
  submit.type = 'submit'; $('#quiz').append(submit);
  $('#game-title').textContent = `${difficulty} - five questions`;
  active = true;
  show('game'); $('#game-title').focus();
  $('#timer').textContent = 'Take your time. Unanswered questions count as incorrect.';
  if ($('#timed').checked) {
    const deadline = Date.now() + 20000;
    $('#timer').textContent = 'Time remaining: 20 seconds';
    timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      $('#timer').textContent = `Time remaining: ${remaining} seconds`;
      if (remaining <= 0) finish(true);
    }, 1000);
  }
});
function finish(timedOut = false) {
  if (!active) return;
  active = false; clearInterval(timer);
  const answers = new FormData($('#quiz'));
  let score = 0;
  $('#review').replaceChildren();
  round.forEach((question, index) => {
    const answer = answers.get(`q${index}`);
    const correct = answer === question.correct_answer;
    if (correct) score++;
    const item = element('div', '', 'review-item');
    item.append(element('strong', question.question), element('p', `Your answer: ${answer || 'Not answered'}`, correct ? 'correct' : 'incorrect'));
    if (!correct) item.append(element('p', `Correct answer: ${question.correct_answer}`));
    $('#review').append(item);
  });
  $('#score').textContent = `${score} / 5`;
  $('#result-title').textContent = timedOut ? "Time's up!" : 'Your result';
  scores.push({name: $('#player').value.trim() || 'Guest', score, difficulty});
  scores.sort((a, b) => b.score - a.score);
  scores = scores.slice(0, 10);
  try { localStorage.setItem(storageKey, JSON.stringify(scores)); $('#save-status').textContent = 'Score saved on this device.'; }
  catch { $('#save-status').textContent = 'Browser storage is unavailable. This score will only stay until you leave the page.'; }
  renderScores(); show('result'); $('#result-title').focus();
}
$('#quiz').addEventListener('submit', (event) => { event.preventDefault(); finish(); });
function menu() { active = false; clearInterval(timer); show('menu'); $('#start').focus(); }
$('#again').addEventListener('click', menu);
$('#quit').addEventListener('click', menu);
$('#clear').addEventListener('click', () => {
  scores = []; try { localStorage.removeItem(storageKey); } catch { /* storage may be disabled */ }
  renderScores();
});
renderScores();
async function loadQuestions() {
  try {
    const response = await fetch('./questions.json');
    if (!response.ok) throw new Error('Unable to load questions');
    bank = await response.json();
    $('#start').disabled = false; $('#start').textContent = 'Start quiz!';
  } catch {
    $('#load-status').textContent = 'The questions could not load. Refresh the page to try again.';
    $('#start').textContent = 'Questions unavailable';
  }
}
loadQuestions();
