// filter.js — handles category filtering for the games section

// grab all filter buttons and all game cards
const catBtns = document.querySelectorAll('.pp-cat');
const cards = document.querySelectorAll('.game-card-wrap');

catBtns.forEach(function(btn) {
  btn.addEventListener('click', function() {

    // remove active from all buttons, set it on the clicked one
    catBtns.forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');

    var selected = btn.dataset.cat;

    // loop through cards and show/hide based on category
    cards.forEach(function(card) {
      var match = selected === 'all' || card.dataset.cat === selected;
      if (match) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });

  });
});
