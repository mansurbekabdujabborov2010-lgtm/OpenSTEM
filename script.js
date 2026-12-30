const acceleration = document.querySelector('#acceleration');
const time = document.querySelector('#time');
const accelValue = document.querySelector('#accel-value');
const timeValue = document.querySelector('#time-value');
const velocity = document.querySelector('#velocity');
const distance = document.querySelector('#distance');
const dot = document.querySelector('#motion-dot');

function updateModel() {
  const a = Number(acceleration.value);
  const t = Number(time.value);
  const v = a * t;
  const s = 0.5 * a * t * t;
  accelValue.textContent = `${a.toFixed(1)} m/s²`;
  timeValue.textContent = `${t.toFixed(1)} s`;
  velocity.innerHTML = `${v.toFixed(1)} <small>m/s</small>`;
  distance.innerHTML = `${s.toFixed(1)} <small>m</small>`;
  dot.style.left = `${Math.min(92, (s / 500) * 92)}%`;
}
acceleration.addEventListener('input', updateModel);
time.addEventListener('input', updateModel);
document.querySelector('#year').textContent = new Date().getFullYear();
updateModel();
