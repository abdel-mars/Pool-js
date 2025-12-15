
export const  getArchitects =  () => {
    const ppl = Array.from(document.body.children).filter(e => e.id !== 'buttons')
    const archi = ppl.filter(e => e.tagName === 'A')
    const nonArchi = ppl.filter((e => e.tagName !== 'A'));
    return [archi, nonArchi]
}

export const getClassical = () => {
    const ppl = Array.from(document.body.children).filter(e => e.id !== 'buttons')
    const archi = ppl.filter(e => e.tagName === 'A')
    const classical = archi.filter(e => e.classList.contains('classical'));
    const notClass = archi.filter(e => !e.classList.contains('classical'));
    return [classical, notClass]
}

export const getActive = () => {
    const [classical] = getClassical();
    const active = classical.filter((e => e.classList.contains('active')));
    const notActive = classical.filter((e => !e.classList.contains('active')));
    return [active, notActive];

}

export const getBonannoPisano = () => {
    const [active] = getActive();
    const bona = document.getElementById('BonannoPisano');
    const rem = active.filter(e => e.id !== 'BonannoPisano')
    return [bona, rem]
}

