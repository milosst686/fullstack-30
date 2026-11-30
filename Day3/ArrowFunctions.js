const numbers = [3,56,2,46,5]

// Most basic form of function
function squareNumber(x){
    return x*x;
}

console.log(numbers.map(squareNumber));

// intermediate form - anonymous function
console.log(numbers.map(function(x){
    return x*x;
}));

// Advanced - arrow funcitons
console.log(numbers.map((x)=>{ 
    return x*x; 
}));
//alos can be writine as x => without prentaces since is single input but (x,y) => must have them because of 2 or more inputs
// and even shortened a bit more since it is single line statement console.log(numbers.map(x=>x*x));
//With braces, you must write return. Without braces, the expression is returned automatically: x => x * x.

//Challenge, refactoring mapFilterReduce functions to shortest form
const newNumbersNested = numbers.map(x => x*2);
const newFilteredNumbers = numbers.filter(num => num > 10);
const reduceNumber = numbers.reduce((accumulator, currentNumber)=> accumulator+currentNumber,0);

console.log(`Filtered numbers: ${newFilteredNumbers}\nNested numbers: ${newNumbersNested}\nReduced numbers: ${reduceNumber}`);
