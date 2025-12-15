import { colors } from './fifty-shades-of-cold.data.js';


export function generateClasses() {
  const style = document.createElement('style');
  style.type = 'text/css';
  document.head.appendChild(style);

  let css = '';
  for (const color of colors) {
    css += `.${color} { background: ${color}; }\n`;
  }

  style.textContent = css;
}

export function generateColdShades() {
  const cold = ['aqua', 'blue', 'turquoise', 'green', 'cyan', 'navy', 'purple'];

  for (const color of colors) {
    if (cold.some(itis => color.includes(itis))) {
      const div = document.createElement('div');
      div.className = color;
      div.textContent = color;
      div.addEventListener('click', () => choseShade(color));
      document.body.appendChild(div);
    }
  }
}

export function choseShade(chosenColor) {
  const divs = document.querySelectorAll('div');
  for (const div of divs) {
    div.className = chosenColor;
  }
}
