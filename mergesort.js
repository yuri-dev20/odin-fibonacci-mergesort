function mergeSort(arr) {
    if (arr.length < 2) {
        return arr;
    }

    const middle = Math.floor(arr.length / 2);
    const leftArr = arr.slice(0, middle);
    const rightArr = arr.slice(middle);

    return merge(mergeSort(leftArr), mergeSort(rightArr));
}

function merge(leftArr, rightArr) {
    let resultArr = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while(leftIndex < leftArr.length && rightIndex < rightArr.length) {
        if (leftArr[leftIndex] <= rightArr[rightIndex]) {
            resultArr.push(leftArr[leftIndex]);
            leftIndex++;

        } else {
            resultArr.push(rightArr[rightIndex]);
            rightIndex++;

        }
    }

    return resultArr.concat(leftArr.slice(leftIndex)).concat(rightArr.slice(rightIndex));
}

console.log("Merge Sort")
console.log("")
console.log("Test 1:", mergeSort([]));
console.log("Test 2:", mergeSort([73]));
console.log("Test 3:", mergeSort([1, 2, 3, 4, 5]));
console.log("Test 4:", mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log("Test 5:", mergeSort([105, 79, 100, 110]));