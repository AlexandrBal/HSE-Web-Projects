const charactBtn = document.querySelector('.characteristic');
const inventBtn = document.querySelector('.inventory');
const charactList = document.querySelector('.stats-list');
const inventList = document.querySelector('.inventory-list');
const charSelect = document.querySelector('#char-select');
const mainCard = document.querySelector('.main-card');
const name = document.querySelector('.name');
const xp = document.querySelector('.xp');
const completeBtn = document.querySelector('.complete');
const questBtn = document.querySelector('.quest-notif');
const modalOverlay = document.querySelector('.modal-overlay');
const modalOkBtn = document.querySelector('.modal-ok');

questBtn.addEventListener('click', () => {
  modalOverlay.classList.remove('hidden');
});

modalOkBtn.addEventListener('click', () => {
  modalOverlay.classList.add('hidden');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.add('hidden');
  }
});

completeBtn.addEventListener('click', () => {
  const currentXp = Number(xp.textContent);
  xp.textContent = currentXp + 10;
})

charSelect.addEventListener('change', (e) => {
  const value = e.target.value;
  if (value === 'mage') {
    mainCard.style.backgroundColor = 'rgb(60, 100, 239)';
    name.textContent = 'Магистр';
  } else if (value === 'rogue') {
    mainCard.style.backgroundColor = 'rgb(221, 158, 22)';
    name.textContent = 'Тень';
  } else {
    mainCard.style.backgroundColor = 'rgb(239, 48, 48)';
    name.textContent = 'Громила';
  }
});

charactBtn.addEventListener('click', () => {
  charactList.classList.remove('hidden');
  inventList.classList.add('hidden');
})

inventBtn.addEventListener('click', () => {
  inventList.classList.remove('hidden');
  charactList.classList.add('hidden');
})
