let startN = parseInt(prompt("Enter N:"));
let sVal = parseInt(prompt("Enter seed:"));
let countSteps = 0;
while (countSteps < 3) {
    if (startN % 2 == 0) startN = (startN / 2) + sVal;
    else startN = (startN * 3) + sVal;
    countSteps++;
}
let middle = Math.floor(startN / 10) % 10;
if (startN >= 100 && startN <= 999 && middle == sVal) alert("YES, " + startN);
else alert("NO, " + startN);