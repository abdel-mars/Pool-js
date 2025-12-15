export const generateLetters = () => {
    for (let i = 0; i < 120; i++) {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        const randomAsci = Math.floor(Math.random()*26)
        const randomChar = chars[randomAsci]
        const divs = document.createElement('div')

        const start = 11;
        const last = 130;
        const indexSize = (last - start) / 119;
        const fontSize = start + i *  indexSize
        divs.style.fontSize = fontSize+'px'

        if (i < 40) {
            divs.style.fontWeight = '300'
        } else if (i < 80) {
            divs.style.fontWeight  = '400'
        } else {
            divs.style.fontWeight = '600'
        }
        divs.textContent = randomChar;
        document.body.appendChild(divs);
    }
}