// category filter
const catBtns = document.querySelectorAll('.pp-cat');
const cards   = document.querySelectorAll('.game-card-wrap');

catBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    catBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const selected = btn.dataset.cat;
    cards.forEach(card => {
      const show = selected === 'all' || card.dataset.cat === selected;
      card.classList.toggle('hidden', !show);
    });
  });
});

// play button
function playGame(name) {
  alert('Opening ' + name + '... have fun! 🎀');
}
