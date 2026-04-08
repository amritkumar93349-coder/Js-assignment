let nInput = parseInt(prompt("Enter N:"));
let kInput = parseInt(prompt("Enter K:"));
var xVar = 0;
var foundX = -1;
while (xVar <= 10000) {
    let checkNum = nInput + xVar;
    if (checkNum % kInput == 0) {
        let s = "" + checkNum;
        let r = s.split("").reverse().join("");
        if (s == r) { foundX = xVar; break; }
    }
    xVar++;
}
alert(foundX);