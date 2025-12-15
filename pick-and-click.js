export function pick() {
  const NS = 'http://www.w3.org/2000/svg';

  const hslDiv = document.createElement('div');
  hslDiv.className = 'text hsl';

  const hueDiv = document.createElement('div');
  hueDiv.className = 'text hue';

  const lumDiv = document.createElement('div');
  lumDiv.className = 'text luminosity';

  document.body.append(hslDiv, hueDiv, lumDiv);

  const svg = document.createElementNS(NS, 'svg');
  const axisX = document.createElementNS(NS, 'line');
  const axisY = document.createElementNS(NS, 'line');

  axisX.setAttribute('id', 'axisX');
  axisY.setAttribute('id', 'axisY');

  axisX.setAttribute('y1', '0');
  axisX.setAttribute('y2', String(window.innerHeight));
  axisY.setAttribute('x1', '0');
  axisY.setAttribute('x2', String(window.innerWidth));

  svg.append(axisX, axisY);
  document.body.append(svg);

  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const map = (v, inMin, inMax, outMin, outMax) =>
    outMin + (outMax - outMin) * ((v - inMin) / (inMax - inMin));

  let lastX = window.innerWidth / 2;
  let lastY = window.innerHeight / 2;

  function updateFromMouse(x, y) {
    lastX = x;
    lastY = y;

    const hue = Math.round(clamp(map(x, 0, window.innerWidth, 0, 360), 0, 360));
    const lum = Math.round(clamp(map(y, 0, window.innerHeight, 0, 100), 0, 100));
    const sat = 50;

    const hslStr = `hsl(${hue}, ${sat}%, ${lum}%)`;

    document.body.style.backgroundColor = hslStr;
    const rgb = getComputedStyle(document.body).backgroundColor;
    document.body.style.background = rgb;

    hslDiv.textContent = hslStr;
    hueDiv.textContent = String(hue);
    lumDiv.textContent = `${lum}%`;

    axisX.setAttribute('x1', String(x));
    axisX.setAttribute('x2', String(x));
    axisX.setAttribute('y2', String(window.innerHeight));

    axisY.setAttribute('y1', String(y));
    axisY.setAttribute('y2', String(y));
    axisY.setAttribute('x2', String(window.innerWidth));
  }

  async function copyCurrentHSL() {
    const text = hslDiv.textContent || '';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      hslDiv.style.transform = 'scale(1.04)';
      setTimeout(() => (hslDiv.style.transform = ''), 120);
    } catch {}
  }

  function handleResize() {
    axisX.setAttribute('y2', String(window.innerHeight));
    axisY.setAttribute('x2', String(window.innerWidth));
    updateFromMouse(lastX, lastY);
  }

  window.addEventListener('mousemove', (e) => {
    updateFromMouse(e.clientX, e.clientY);
  });

  window.addEventListener('click', copyCurrentHSL);
  window.addEventListener('resize', handleResize);

  updateFromMouse(lastX, lastY);
}
