const checkInButton = document.getElementById('check-in-btn');
const checkInMessage = document.getElementById('check-in-message');
const choiceButtons = document.querySelectorAll('.choice-btn');
const gameResult = document.getElementById('game-result');
const breatheButton = document.getElementById('breathe-btn');
const breathProgress = document.getElementById('breath-progress');
const breatheMessage = document.getElementById('breathe-message');

function updateMessage() {
  const count = Number(localStorage.getItem('safeChoices') || 0);
  const nextMessage = count === 0
    ? 'You logged your first safe choice. That matters.'
    : `You logged ${count} safe choice${count === 1 ? '' : 's'}. Keep going.`;

  checkInMessage.textContent = nextMessage;
}

function updateGameMessage() {
  const count = Number(localStorage.getItem('challengeWins') || 0);
  gameResult.textContent = count === 0
    ? 'Pick a healthy action to start your streak.'
    : `Healthy choice streak: ${count}`;
}

function updateBreathingMessage(countOverride) {
  const count = typeof countOverride === 'number'
    ? countOverride
    : Number(localStorage.getItem('breathingRounds') || 0);
  const progress = Math.min(100, (count / 4) * 100);
  breathProgress.style.width = `${progress}%`;

  if (count === 0) {
    breatheMessage.textContent = 'Start the breathing round when you are ready.';
    return;
  }

  if (count >= 4) {
    breatheMessage.textContent = 'You completed a full breathing round. Great job.';
    return;
  }

  breatheMessage.textContent = `Breaths completed: ${count}/4`;
}

checkInButton?.addEventListener('click', () => {
  const count = Number(localStorage.getItem('safeChoices') || 0) + 1;
  localStorage.setItem('safeChoices', String(count));
  updateMessage();
});

choiceButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const count = Number(localStorage.getItem('challengeWins') || 0) + 1;
    localStorage.setItem('challengeWins', String(count));
    gameResult.textContent = `${button.textContent} is a strong choice. Win ${count}.`;
  });
});

breatheButton?.addEventListener('click', () => {
  const count = Number(localStorage.getItem('breathingRounds') || 0) + 1;
  localStorage.setItem('breathingRounds', String(count));
  if (count >= 4) {
    localStorage.setItem('breathingRounds', '0');
    updateBreathingMessage(0);
    breatheMessage.textContent = 'You completed a full breathing round. Great job.';
    return;
  }
  updateBreathingMessage(count);
});

updateMessage();
updateGameMessage();
updateBreathingMessage();
