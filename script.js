const byId = id => document.getElementById(id);
const photos = [
  ['earthrise', 'Земля над місячним горизонтом', 'Схід Землі · Аполлон-8'],
  ['moon', 'Астронавт на поверхні Місяця', 'На поверхні Місяця · Аполлон-11'],
  ['earth', 'Освітлена Земля на чорному тлі', 'Блакитна планета · Аполлон-17']
];
let current = 0;
let timer;
let seconds = 3;

function nextPhoto() {
  current = (current + 1) % photos.length;
  const [file, alt, caption] = photos[current];
  byId('slide').src = 'images/' + file + '.jpg';
  byId('slide').alt = alt;
  byId('caption').textContent = caption;
}

function startShow() {
  clearInterval(timer);
  timer = setInterval(nextPhoto, seconds * 1000);
  byId('timing').textContent = 'Інтервал показу — ' + seconds + ' с.';
}

const dialog = byId('dialog');
function configure() {
  clearInterval(timer);
  byId('seconds').value = seconds;
  dialog.showModal();
}
byId('configure').addEventListener('click', configure);
byId('interval').addEventListener('submit', event => {
  event.preventDefault();
  seconds = byId('seconds').valueAsNumber;
  dialog.close();
});
dialog.addEventListener('close', startShow);

function updateTheme() {
  const hour = new Date().getHours();
  let theme = 'night', name = 'Ніч';
  if (hour >= 6 && hour < 12) { theme = 'morning'; name = 'Ранок'; }
  else if (hour >= 12 && hour < 18) { theme = 'day'; name = 'День'; }
  else if (hour >= 18 && hour < 22) { theme = 'evening'; name = 'Вечір'; }
  document.body.dataset.theme = theme;
  byId('period').textContent = name + ' за місцевим часом';
}

const low = byId('low');
const high = byId('high');
function drawBoard() {
  const min = low.valueAsNumber;
  const max = high.valueAsNumber;
  const range = max - min + 1;
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || !Number.isSafeInteger(range) || range < 1) {
    high.setCustomValidity('Введіть цілі безпечні межі. Максимум має бути не меншим за мінімум.');
    high.reportValidity();
    return;
  }
  const rows = document.createDocumentFragment();
  for (let row = 0; row < 10; row++) {
    const tr = document.createElement('tr');
    for (let col = 0; col < 10; col++) {
      const cell = tr.insertCell();
      cell.textContent = min + Math.floor(Math.random() * range);
    }
    rows.append(tr);
  }
  byId('cells').replaceChildren(rows);
}
byId('range').addEventListener('input', () => high.setCustomValidity(''));
byId('range').addEventListener('submit', event => {
  event.preventDefault();
  drawBoard();
});
updateTheme();
setInterval(updateTheme, 60000);
drawBoard();
configure();
