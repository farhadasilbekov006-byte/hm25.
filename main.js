// 1. Напиши рекурсивную функцию buildStairs(n), которая возвращает строку-лесенку.
// Каждая строка — это число #, равное номеру строки.
// buildStairs(3)

// вернет
// #
// ##
// ###

function buildStairs(n, str = '#') {
    if(n===0) return;
    console.log(str);
    buildStairs (n - 1, str + '#');
}
buildStairs(3)


// 2. Напиши рекурсивную функцию eatArray(arr), которая возвращает , но ест его с конца 


// То есть последний элемент становится первым.
// eatArray([1, 2, 3, 4])

// вернет
// [4, 3, 2, 1]

function eatArray(arr) {
    eatArray([1, 2, 3, 4])
    arr.reverse
}