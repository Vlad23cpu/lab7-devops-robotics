import { kits, getPlatforms, filterKits } from './catalog.js';

const searchInput = document.querySelector('#search');
const platformSelect = document.querySelector('#platform');
const listEl = document.querySelector('#items');
const statusEl = document.querySelector('#status');

for (const platform of getPlatforms(kits)) {
  const option = document.createElement('option');
  option.value = platform;
  option.textContent = platform;
  platformSelect.append(option);
}

function render() {
  const found = filterKits(kits, searchInput.value, platformSelect.value);
  listEl.replaceChildren();

  if (found.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'За заданими умовами наборів не знайдено.';
    listEl.append(empty);
  } else {
    for (const item of found) {
      const li = document.createElement('li');
      li.className = 'kit-card';

      const title = document.createElement('strong');
      title.textContent = item.name;

      const meta = document.createElement('span');
      meta.className = 'meta';
      meta.textContent = `${item.platform} / ${item.level} / ${item.price} грн`;

      li.append(title, meta);
      listEl.append(li);
    }
  }

  statusEl.textContent = `Знайдено наборів: ${found.length} із ${kits.length}`;
}

searchInput.addEventListener('input', render);
platformSelect.addEventListener('change', render);
render();
