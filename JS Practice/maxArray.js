function maxInArray(arr) {
    let max = Number.MIN_SAFE_INTEGER;
    for (let i of arr) {
        max = (i > max) ? i : max;
    }
    return max;
}