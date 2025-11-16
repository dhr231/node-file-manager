function reverseStr(str) {
    let result = "";
    for (let j = str.length - 1; j >= 0; j--) {
        result += str[j];
    }
    console.log(result);
}

reverseStr("hello");