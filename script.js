// app.js
// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn) {
  menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
}

// Live clock
function startTime() {
  const today = new Date();
  const h = String(today.getHours()).padStart(2, '0');
  const m = String(today.getMinutes()).padStart(2, '0');
  const s = String(today.getSeconds()).padStart(2, '0');
  const date = today.toDateString();
  const el = document.getElementById('txt');
  if (el) el.textContent = `${date} • ${h}:${m}:${s}`;
  setTimeout(startTime, 1000);
}
startTime();

// Last updated (document.lastModified)
(function() {
  const last = new Date(document.lastModified);
  const opts = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  const el = document.getElementById('lastUpdated');
  if (el) el.textContent = `Last updated: ${last.toLocaleString('en-US', opts)}`;
})();
