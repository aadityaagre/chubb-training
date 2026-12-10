let arr = [23, 67, 46, 33, 22, 1, 9]

for (let num of arr) {
    console.log(num + ' is ' + (num % 2 === 0 ? 'even' : 'odd'));
}