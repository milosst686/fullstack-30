const numbers = [3,56,2,48,5];

//Map - Create a new array by doing something with each item in an array 

//new way of iteration
function double(x){
    return x*2;
}
const newNumbers = numbers.map(double);
//Shortened function - nested

const newNumbersNested = numbers.map(function (x){
    return x*2;
});

//Old way of itteration - For each
function doubleNumberInArray(x)
{
    numbers.push(x*2);
}
numbers.forEach(doubleNumberInArray);
//Shortened function - nested
numbers.forEach(function (x){
    numbers.push(x*2);
});

//Filter -Create a new array by keeping the items that return true

//Shortened function - nested
const newFilteredNumbers = numbers.filter(function(num){
    return num > 10;
});

//Old way of itteration
let newFilteredNumber= [];
numbers.forEach(function (num){
    if(num > 10){
        newFilteredNumber.push(num);
    }
});

//Reduce - Acumulate value by doing something to each item in an array

//Sum of all numbers in array - Old way of itteration
const numbersToReduce = [3,56,2,48,5];
let newReduceNumbers =  0;
numbersToReduce.forEach(function(currentNum){
newReduceNumbers += currentNum;
});
console.log(`Sum of all numbers in array: ${newReduceNumbers}`);

//Reduce funciton
let reduceNumber = numbersToReduce.reduce(function(accumulator, currentNumber){
    return accumulator+currentNumber;
},0);

console.log(reduceNumber);

// rewriting myMap and myFunction since it wasnt clear for me first time:
function myMap(array, fun)
{
    const resault = [];
    for(const item of array)
    {
        resault.push(fun(item));
    }
    return resault;
}
console.log(myMap([3, 56, 2], x => x * 2))

//Rewriting myFilter
function myFilter(aray, fn){
    const resault = [];
    for(const item of aray)
    {
        if(fn(item))
         resault.push(item);
    }
    return resault;
}
console.log(myFilter([3, 56, 2, 48, 5], x => x > 10)); 