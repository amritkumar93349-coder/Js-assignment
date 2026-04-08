function judge() {
    let aAns = parseInt(prompt("a:"));
    let bAns = parseInt(prompt("b:"));
    let cAns = parseInt(prompt("c:"));
    let res = (3 * aAns) + bAns - (2 * cAns);
    if (res < 0) res = 0;
    if ((aAns + bAns + cAns) > 50) res -= 10;
    let out = (res >= 60) ? "PASS" : "FAIL";
    alert(res + ", " + out);
}
judge();