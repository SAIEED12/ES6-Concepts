// console.log(add(10, 20));
// function declaration
function add(num1, num2) {
    return num1 + num2;
}

// console.log(add2(30, 40));
// function expression
const add2 = function (num1, num2) {
    return num1 + num2;
}
// console.log(add2(30, 40));

// arrow function
const add3 = (num1, num2) => num1 + num2; //  => this symbol means return. Here num1+num2 will return.
console.log(add3(50, 60));

const multiple = (a, b) => a * b; //return a*b

const tenTimes = x => x * 10; 
const tenTimes2 = (x) => x * 10; //Using of bracket is optional
const getPi = () => 3.1416; //if there is no parameter then bracket must be used
const addAll = (a, b, c, d, e, f) => a + b + c + d + e + f;
const isEven = num => num % 2 === 0;

const doMath = (x, y) => {  //For multiline {} and return keyword must be used.
    const sum = x + y;
    const diff = x - y;
    const result = sum * diff;
    return result;
}

const divide = (p, q) => p / q;

// document.getElementById('btn').addEventListener('click', () =>{})
document.getElementById('btn').addEventListener('click',  (event) => {});