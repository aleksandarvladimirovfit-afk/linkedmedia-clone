const answers = {};
let current = 1;

const progressBar = document.getElementById('progressBar');
const progressWrap = progressBar.parentElement;
const topbar = document.querySelector('.quiz__topbar');
const stepLabel = document.getElementById('stepLabel');
const backBtn = document.getElementById('globalBack');
const cards = document.querySelectorAll('.quiz__card[data-step]');

function showStep(step) {
  current = step;
  cards.forEach((c) => { c.hidden = c.dataset.step !== String(step); });

  if (step === 'qualified' || step === 'notfit') {
    topbar.hidden = true;
    progressWrap.hidden = true;
    return;
  }

  topbar.hidden = false;
  progressWrap.hidden = false;
  backBtn.hidden = step === 1;

  stepLabel.textContent = `Въпрос ${step} от 6`;
  progressBar.style.width = (step / 6) * 100 + '%';
}

document.querySelectorAll('.quiz__option').forEach((btn) => {
  btn.addEventListener('click', () => {
    answers[btn.dataset.field] = btn.dataset.value;
    const step = Number(btn.closest('.quiz__card').dataset.step);

    // TODO: изпрати `answers` към CRM/имейл/Google Sheet чрез свой backend или Zapier/Make webhook.
    if (step === 6) {
      console.log('Quiz answers', answers);
      showStep('qualified');
    } else {
      showStep(step + 1);
    }
  });
});

backBtn.addEventListener('click', () => {
  if (typeof current === 'number' && current > 1) showStep(current - 1);
});

showStep(1);
