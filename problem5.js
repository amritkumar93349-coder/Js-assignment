function solveQ5() {
    let targetN = parseInt(prompt("N:"));
    let seedVal = parseInt(prompt("Seed:"));
    let total = 0;
    let numM = 0;
    let skip = seedVal + 2;
    for (numM = 1; total < targetN; numM++) {
        if (numM % skip != 0) {
            total += numM;
        }
    }
    alert("m: " + (numM - 1) + ", sum: " + total);
}
solveQ5();