export const build = (brick) => {
    let count = 0;

    const timed = setInterval(() => {
        count++;
        const brickElem  = document.createElement('div')
        brickElem.id = `brick-${count}`
        if (count % 3 === 2) {
            brickElem.dataset.foundation = 'true';
    }



        document.body.appendChild(brickElem)
        if (count === brick) {
            clearInterval(timed)
        }
    }, 100)
}
export const repair = (...ids) => {
  ids.forEach(id => {
    const elem = document.getElementById(id);
    if (!elem) return;

    if (elem.dataset.foundation === 'true') {
      elem.dataset.repaired = 'in progress';
    } else {
      elem.dataset.repaired = 'true';
    }
  });
}

export const destroy = () => {
  const bricks = document.querySelectorAll('div[id^="brick-"]');
  const lastBrick = bricks[bricks.length - 1];
  
    lastBrick.remove();
};
