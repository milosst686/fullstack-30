// const firstName = prompt("First person name");
// const secondName = prompt("Second person name");
const firstName = "John";
const secondName = "Jane";


//compatibilityTheory(firstName,secondName);
//compatibilityTheoryCustomMessage(firstName,secondName);
//equalityTest();
//leapYearChallenge(2100);
//checkGuestList(firstName);
//checkGuestList("Ronaldo");
//fizzAndBuzz(100);
//whosePaying();
fibbonacciSequence(5);

function compatibilityTheory(first,second)
{
//Original code
/*let compability = Math.random();
compability = Math.floor(compability*100)+1;*/

//Shortened expression of same code
const compability = Math.floor(Math.random()*100)+1;
console.log(`${first} and ${second} are compatible ${compability}%`);
}

function compatibilityTheoryCustomMessage(first,second)
{

const compability = Math.floor(Math.random()*100)+1;
if(compability >80)
    console.log(`${first} and ${second} you are ${compability}% compatible. You are perfect for eachother, almost like this match was made in heaven `);
else{
    console.log(`${first} and ${second} are ${compability}% compatible`);
}
}

function equalityTest()
{
 const a = 5;
 const b = "5";

    a==b? console.log(`Yes they are equal because ${a} is same as ${b}`):console.log( `Not equal becasuse a is ${typeof(a)} and b is ${typeof(b)}`);
    a===b? console.log(`Yes they are equal because ${a} is same as ${b}`):console.log( `Not equal becasuse a is ${typeof(a)} and b is ${typeof(b)}`);

    console.log(a!=b);
    console.log(a!==b);
}

function leapYearChallenge(year)
{

    // Leap year is on every year that is evenly divisible by 4
    //except every year that is evenly divisible by 100
    //unless the year is also evenly divisible by 400

    if(year%4 === 0 ){
        if(year%100 === 0){
            if(year%400 === 0)
                {
                    console.log(`${year} is Leap year`)
                }
                else {
                    console.log(`${year} is not Leap year`)
                }
        } else {
                 console.log(`${year} is Leap year`)
            }
    
    }
    else {
        console.log(`${year} is not Leap year`)
    }
        
}

function checkGuestList(name)
{
    const guestList = ["John", "Doe", "Jane", "Peter", "Thor", "Man", "Harry"];
    return guestList.includes(name) ? console.log(`${name} is on guest list, you can come in`):console.log(`${name} is not on guest list, can't let you in`);
}

function fizzAndBuzz(number)
{
 /*print numbers from 1 to 100
 For multiples of 3, print Fizz
 For multiples of 5, print Buzz
 For multiples of 3 and 5 print FizzBuzz*/

 for(let i =1; i<=number;i++)
 {
    if(i%3===0 && i%5===0)
    {
       console.log("FizzBuzz");

    }
    else if(i%3===0)
        {
            console.log("Fizz");
        }
    else if(i%5===0)
        {
            console.log("Buzz");
        }
    else
    {
        console.log(i);
    }
 }
}

function whosePaying()
{
    //Function is used to choose random name from array
    const listOfNames = ["Angela", "Ben", "Jenny", "Michael", "Chloe"];
    const randomNumber = Math.floor(Math.random()*listOfNames.length);
    const randomName = listOfNames[randomNumber];
    console.log(`${randomName} you are paying!`);
}

function fibbonacciSequence(timesToRepeat)
{
    let start = [];

    if(timesToRepeat==0)
    {
        start.push(0);
    }
    else if(timesToRepeat===1)
    {
    start.push(0);
    start.push(1);
    }
    else{    
        start.push(0);
        start.push(1); 
        for(var i=1;i<=timesToRepeat-2; i++)
        {
            start.push(start[i]+start[i-1]);   
        }
    }
    console.log(start);
}

function countDown()
{
    // Task create code that will count down from 99 bottles till 90 bottles
    let x= 99;
    while(x>=90)
    {
        console.log(`${x} bottles!`);
        x--;
    }
}