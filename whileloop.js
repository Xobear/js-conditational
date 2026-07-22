/*  let i =0;
while(i<=10){
    console.log("count:", i)
    i++;
} 
 problem solving 
let currentNumber=1;
let totalNumber=0;

while(totalNumber<50){
    totalNumber+=currentNumber;
    currentNumber++;
}
console.log ("final number:", totalNumber)
console.log("last number to added:", currentNumber-1);

Problem 2: Digit Processing (Reversing a Number)  */
let num = 1234;
let reversed = 0;
while ( num > 0){
   let lastDigit = num % 10;
    reversed = (reversed * 10) + lastDigit;
    num = Math.floor (num / 10);
}
console.log("reversed number:",reversed)

let value = 200;
let count = 3;
while(value < 0){
    value/=5;
    count++;
}
console.log("total Divission:", count)