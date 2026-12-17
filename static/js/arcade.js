(() => {
  const arcade = document.querySelector('.arcade');
  const search = arcade.querySelector('input');
  const filters = arcade.querySelectorAll('[data-filter]');
  const games = arcade.querySelectorAll('[data-kind]');
  let category = 'all';
  function update() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const game of games) {
      game.hidden = (category !== 'all' && game.dataset.kind !== category)
        || !game.textContent.toLowerCase().includes(query);
      if (!game.hidden) count++;
    }
    arcade.querySelector('#game-count').textContent = count;
    arcade.querySelector('#no-games').hidden = count > 0;
  }
  for (const button of filters) {
    button.addEventListener('click', () => {
      category = button.dataset.filter;
      filters.forEach(item => item.setAttribute('aria-pressed', item === button));
      update();
    });
  }
  search.addEventListener('input', update);
  update();
})();
