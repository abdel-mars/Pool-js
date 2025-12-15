import { styles } from './pimp-my-style.data.js'

let i = 0;
let dir = 1;
export const pimp = () => {
    const button = document.querySelector('.button')
    i += dir

    if (i >= styles.length) {
        i = styles.length;
        dir = -1;
    } else if (i <= 0) {
        i = 0;
        dir = 1;
    }

    const check = (i === styles.length) || (dir === -1 && i > 0);
    button.className = 'button';
    
    for (let ii = 0; ii < i; ii++) {
        button.classList.add(styles[ii]);
    }
    if (check) {
        button.classList.add('unpimp');
    }
}
