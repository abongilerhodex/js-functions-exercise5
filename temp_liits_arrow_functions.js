// TODO: Create a multiline string using template literals
let string = `This is the first line.
This is the second line.
Kore wa san-gyome desu.
`
console.log(string);
// TODO: Create a function that uses template literals for HTML generation
function htmlGenerator(){
  return `
  <div>
  <h3>Kore wa midashi desu</h3>
  <p>Kore wa danraku desu. Watashi wa Abongile desu.  </p>
  </div>
  `
}
console.log(htmlGenerator());
// TODO: Convert regular functions to arrow functions
// commented out regular functions
// function sum(a, b) {
//   return a + b
// }

// function square(a){
//   return a * a
// }

// regular function as an arrow function
const sum = (a, b) => a  + b ;
const square = (a) => a * a;

// TODO: Use arrow functions with array methods
const users = [
  { userId: 1001, name: 'Sarah', age: 21, awesome: false },
  { userId: 1002, name: 'Abongile', age: 20, awesome: true },
  { userId: 1003, name: 'Liam', age: 22, awesome: false}
];
const awesomeUsers = users.filter(user => user.awesome);
console.log(awesomeUsers);
const abongile = users.find(user => user.userId === 1003);
console.log(abongile);

