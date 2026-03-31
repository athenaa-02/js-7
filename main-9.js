function sumNumbers(a, b) {
  let sum = a + b;

  console.log(sum);

  return sum;
}

sumNumbers(1234, 489);
// sumNumbers(35, 8)
// sumNumbers(33463, 834656)
// sumNumbers(347, 8568)

function returnText(name, age) {
  console.log(`hi, my name is : ${name}, and my age is: ${age}`);
}

returnText("natia", 23);
returnText("giorgi", 24);
returnText("magda", 20);

// let number = 67
// console.log(number.toString())

fromNumberToString(23)

function fromNumberToString(num) {
  console.log(num.toString());

  console.log(num.toString() + 48573);
  console.log(num + 32434);
}

fromNumberToString(8347);

const arrFunc = (num) => {
  console.log(num);
};

arrFunc(1);

function exampleFunction() {    
  return "Hello";
  return "World!";
}
console.log(exampleFunction());


const sum = (num1, num2) =>  num1 + num2
console.log(sum(23, 0) + 10);


const functionOne = () => {

} 