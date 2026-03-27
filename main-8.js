let number = 234;

if (number % 2 === 0) {
  console.log("ikofa 2 ze");
} else {
  console.log("ar ikofa 2 ze");
}

// console.log(Math.random() * 10)

// console.log(Math.ceil(4.1))
// console.log(Math.floor(4.9))
// console.log(Math.round(4.5))

// let products = 21

// let pages = Math.ceil(products / 10)

// console.log(pages)

// console.log(Math.floor(Math.random() * 10))

console.log(7 ** 3);
console.log(Math.pow(7, 3));

console.log(Math.sqrt(16));

console.log(27 ** (1 / 3));
console.log(Math.pow(27, 1 / 3));

console.log(Math.min(12, 348, 123, 0, -12783));

console.log(Math.max(234, 435, 1, 354, -23));

let num1 = 31;

let dice = Math.floor(Math.random() * 6) + 1;

console.log(dice);

// let a = 34;
// let b = 34;
// let c = 34;

// if (a > b && a > c) {
//   console.log("a aris kvelaze didi ricxvi");
// } else if (b > a && b > c) {
//   console.log("b aris kvelaze didi ricxvi");
// } else if (c > a && c > b) {
//   console.log("c aris kvelaze didi");
// } else {
//   console.log("samive tolia");
// }



let a = 60;
let b = 60;
let c = 500;

if ((a === b) === c) {
    console.log('samive tolia')
}else{
    if(a > b){
        if(a > c){
            console.log(`${a} aris didi ricxvi`)
        }else{
            console.log(`${c} aris didi ricxvi`)
        }
    }else{
        if(b > c){
        console.log(`${b} aris didi ricxvi`)
        }else{
            console.log(`${c} aris didi ricxvi`)
        }
    }
}

let numb1 = '66'
let numb2 = 66

console.log(numb1 !== numb2)