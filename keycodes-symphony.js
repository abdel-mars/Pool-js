export function compose() {
  document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();

    if (event.key === 'Escape') {
      document.querySelectorAll('.note').forEach(note => note.remove());
      return;
    }

    if (event.key === 'Backspace') {
      const notes = document.querySelectorAll('.note');
      if (notes.length) notes[notes.length - 1].remove();
      return;
    }

    if (/^[a-z]$/.test(key)) {
      const div = document.createElement('div');
      div.className = 'note';
      div.textContent = key;
      const letterI = key.charCodeAt(0) - 'a'.charCodeAt(0);
      const hue = letterI * (360 / 26);
      div.style.background = `hsl(${hue}, 80%, 40%)`;
      document.body.appendChild(div);
    }
  });
}
