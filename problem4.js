function getFare() {
    let b = parseInt(prompt("Base:"));
    let d = parseInt(prompt("Dist:"));
    let m = parseInt(prompt("Late:"));
    let s = parseInt(prompt("Seed:"));
    let f = b + (7 * d);
    if (m > 15) f += 20;
    if (d > 10) f += (0.10 * f);
    if (s % 2 != 0) f -= s;
    else f += s;
    let rounded = Math.ceil(f / 5) * 5;
    alert(rounded);
}
getFare();