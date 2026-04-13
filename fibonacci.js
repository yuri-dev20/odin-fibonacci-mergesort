// Fibonacci without Recursion

function fibs(n) {
    const fibArray = [];

    for (let i = 0; i <n; i++) {
        if (i === 0) {
            fibArray.push(0);

        } else if (i === 1) {
            fibArray.push(1);

        } else {
            fibArray.push(fibArray[i - 1] + fibArray[i - 2]);
        }
    }

    return fibArray;
}

console.log("Fibonacci without recursion")
console.log("")
console.log("Test 1: ", fibs(8));
console.log("Test 2: ", fibs(17));
console.log("Test 3: ", fibs(5));
console.log("Test 4: ", fibs(21));
console.log("Test 5: ", fibs(50));
console.log("")

// Fibonnaci with Recursion

function fibsRec(n) {
    if (n <= 0) {
        return [];
    };
    
    if (n === 1) {
        return [0];
    };

    if (n===2) {
        return [0, 1];
    }

    const seq = fibsRec(n - 1);

    const nextValue = seq[seq.length - 1] + seq[seq.length - 2];

    return [...seq, nextValue];
}

console.log("Fibonacci with recursion")
console.log("")
console.log("Test 1: ",fibsRec(8));
console.log("Test 2: ",fibsRec(17));
console.log("Test 3: ",fibsRec(5));
console.log("Test 4: ",fibsRec(21));
console.log("Test 5: ",fibsRec(50));