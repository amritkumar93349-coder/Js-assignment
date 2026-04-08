let L_val = parseInt(prompt("Enter L:"));
let R_val = parseInt(prompt("Enter R:"));
let K_val = parseInt(prompt("Enter K:"));
let resultCount = 0;
var currentX = L_val;

while (currentX < R_val) {
    if (currentX % K_val === 0) {
        let n = currentX;
        let dSum = 0;
        let zeroFound = false;
        while (n > 0) {
            let d = n % 10;
            if (d === 0) zeroFound = true;
            dSum += d;
            n = Math.floor(n / 10);
        }
        if (!zeroFound && dSum > 1) {
            let primeCheck = true;
            for (var j = 2; j * j <= dSum; j++) {
                if (dSum % j === 0) primeCheck = false;
            }
            if (primeCheck) resultCount++;
        }
    }
    currentX++;
}
alert(resultCount);