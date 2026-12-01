
 let i =0;

function createCounter()
{
   let count =0;
   function addToCount()
   {
    count++;
   }

   function getCount()
   {
    return count;
   }
   return { addToCount, getCount };
}

const firstCounter = createCounter() ;
const secondCounter = createCounter();

firstCounter.addToCount();
firstCounter.addToCount();
firstCounter.addToCount();
firstCounter.addToCount();
secondCounter.addToCount();
firstCounter.addToCount();
secondCounter.addToCount();

console.log(`First counter is:${firstCounter.getCount()}`);
console.log(`Second counter is:${secondCounter.getCount()}`);