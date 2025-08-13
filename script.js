
const tokenEl = document.getElementById('token');
const mcapEl = document.getElementById('mcap');
const holdersEl = document.getElementById('holders');
const charityEl = document.getElementById('charity');
const buyBtn = document.getElementById('buyBtn');
const raydiumBtn = document.getElementById('raydiumBtn');

const tokenInput = document.getElementById('tokenInput');
const buyLink = document.getElementById('buyLink');
const charityInput = document.getElementById('charityInput');
const saveBtn = document.getElementById('saveBtn');

const settings = JSON.parse(localStorage.getItem('hobo-settings') || '{}');

function applySettings() {
  tokenEl.textContent = settings.token || 'To be announced';
  charityEl.textContent = settings.charity || 'Not set';
  buyBtn.href = settings.buy || '#';
  tokenInput.value = settings.token || '';
  charityInput.value = settings.charity || '';
  buyLink.value = settings.buy || '';
}
applySettings();

saveBtn.addEventListener('click', () => {
  const next = {
    token: tokenInput.value.trim(),
    buy: buyLink.value.trim(),
    charity: charityInput.value.trim()
  };
  localStorage.setItem('hobo-settings', JSON.stringify(next));
  Object.assign(settings, next);
  applySettings();
  alert('Saved!');
});

const gallery = document.getElementById('gallery');
document.getElementById('uploadBtn').addEventListener('click', async () => {
  const file = document.getElementById('memeFile').files[0];
  if (!file) return alert('Choose an image first');
  const reader = new FileReader();
  reader.onload = e => {
    const fig = document.createElement('figure');
    const img = document.createElement('img');
    img.src = e.target.result;
    fig.appendChild(img);
    gallery.prepend(fig);
  };
  reader.readAsDataURL(file);
});

let mcap = 0; let holders = 0;
setInterval(()=>{
  mcap += Math.floor(Math.random()*1000);
  holders += Math.random()<0.3 ? 1 : 0;
  mcapEl.textContent = '$' + mcap.toLocaleString();
  holdersEl.textContent = holders.toLocaleString();
}, 1400);
