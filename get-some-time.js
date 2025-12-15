function firstDayWeek(week, year) {
    const janvier = new Date(`${year}-01-01`);

    let day = janvier.getDay();
    if (day === 0) {
        day = 7;
    }
    const lundi = new Date(janvier);
    lundi.setDate(lundi.getDate() - (day-1) + (week-1) * 7);
    if (lundi < janvier) {
        return `01-01-${year}`;
    }
    const dd = String(lundi.getDate()).padStart(2, '0');
    const mm = String(lundi.getMonth() + 1).padStart(2, '0');
    const yyyy = String(lundi.getFullYear()).padStart(4, '0');
    return `${dd}-${mm}-${yyyy}`;
}
console.log(firstDayWeek(2, '0001'));
