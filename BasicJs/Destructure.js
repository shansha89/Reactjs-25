//Normal
let numbers = [10, 20, 30];

// console.log(numbers[0]);
// console.log(numbers[1]);
// console.log(numbers[2]);

//Array Destructuring
const [a, b, c] = numbers;
// console.log(a);
// console.log(b);

//skipping elements
const [first, , third] = numbers;
// console.log(first)
// console.log(third)

//Using default values
const [x, y=2000] = [10];
// console.log(x);
// console.log(y);

//----------------- Object Destructuring ----------------

//Instead of (Normal)
const user = { name: 'Karthick', age:36, city:'Chennai'}
// console.log(user.name);
// console.log(user.age);

//Using Destructuring
const {name , age} = user;
console.log(name);
console.log(age);
