/* for(initialization; Condition; increment/decrement)
    initialization=(let i =0;)
condition=i<5
increment=i++ */
 /* example */
 for( let i = 0; i<10; i++){
    console.log("count:",  i)
 } 
/* common partten variable
counting down */
for ( let i = 10; i>0; i--){
    console.log("count:", i)
}
/* Skipping Numbers (Even Numbers) */
 for(let i=0; i<=10; i+=2){
    console.log ("count:",i)}

/* C. Looping Through an Array */
 const fruits=["apple","banana","cherry"]
for(let i=0; i<fruits.length; i++){
    console.log(fruits[i])}

/* 5. Controlling Loops (break and continue) */
for(let i = 0; i<=10; i++) {
    if(i===4) continue;
if(i===9) break;
console.log(i)}