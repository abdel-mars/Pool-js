export function createCircle() {
  document.addEventListener('click', (e) => {
    const circle = document.createElement('div');
    circle.className = 'circle';
    circle.style.background = 'white';
    circle.style.left = `${e.clientX - 25}px`;
    circle.style.top = `${e.clientY - 25}px`;

    document.body.appendChild(circle);

    window.lastCircle = circle;
    circle.trapped = false;
  });
}

export function setBox() {
  if (window.box) return;
  const box = document.createElement('div');
  box.className = 'box';
  document.body.appendChild(box);
  window.box = box;
}

export function moveCircle() {
  document.addEventListener('mousemove', (e) => {
    if (!window.lastCircle) return;
    
    const circle = window.lastCircle;
    const boxRect = window.box?.getBoundingClientRect();
    const circleSize = 50;

    let newLeft = e.clientX - 25;
    let newTop = e.clientY - 25;

    if (circle.trapped && boxRect) {
      newLeft = Math.max(boxRect.left, Math.min(newLeft, boxRect.right - circleSize));
      newTop = Math.max(boxRect.top, Math.min(newTop, boxRect.bottom - circleSize));
    }

    circle.style.left = `${newLeft}px`;
    circle.style.top = `${newTop}px`;

    if (boxRect) {
      updateTrapState(circle, boxRect);
    }
  });
}

function updateTrapState(circle, boxRect) {
  const circleRect = circle.getBoundingClientRect();

  const isInsideBox = (
    circleRect.left > boxRect.left &&
    circleRect.top > boxRect.top &&
    circleRect.right < boxRect.right &&
    circleRect.bottom < boxRect.bottom
  );

  if (isInsideBox && !circle.trapped) {
    circle.trapped = true;
    circle.style.background = 'var(--purple)';
  }
}