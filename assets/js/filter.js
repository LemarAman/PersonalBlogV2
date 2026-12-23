(() => {
  const group = document.querySelector('.filters');
  const buttons = [...group.querySelectorAll('button')];
  const rows = [...document.querySelectorAll('.posts li')];
  group.hidden = false;
  buttons.forEach((button) => button.addEventListener('click', () => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    rows.forEach((row) => { row.hidden = Boolean(button.dataset.topic) && !row.dataset.topic.split(', ').includes(button.dataset.topic); });
  }));
})();
