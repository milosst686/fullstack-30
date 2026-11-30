/*Solve each with one expression, using arrow functions. Never change products itself. Check your results against the expected values:

1.map: an array of just the names (12 names).
2.filter: products with price under 50 (8 items).
3.reduce: total price of all products. Expected 609.
4.find: the first product with price over 100. Expected Monitor. (find returns the item, or undefined if none matches.)
5.findIndex: the index of the product named "Chair". Expected 4.
6.map returning objects: a new array where each item has the old fields plus priceWithTax (price × 1.2). Write the fields out by hand for now: 
    p => ({ id: p.id, name: p.name, price: p.price, category: p.category, priceWithTax: p.price * 1.2 }). 
    We'll shorten it with spread in 4C. Check that products[0] has no priceWithTax afterwards.
7.Total per category: expected { tech: 340, home: 168, office: 26, travel: 75 }. This is your counter pattern again. First write it with for...of 
    and the notebook object, then rewrite it with reduce starting from {}. In reduce, the callback must return the notebook each time: 
    (acc, p) => { acc[p.category] = (acc[p.category] || 0) + p.price; return acc; }.
8.Most expensive product with reduce: keep the bigger one. Expected Monitor (180).*/

const products = [
    { id: 1,  name: "Keyboard",     price: 45,  category: "tech" },
    { id: 2,  name: "Mouse",        price: 25,  category: "tech" },
    { id: 3,  name: "Monitor",      price: 180, category: "tech" },
    { id: 4,  name: "Desk Lamp",    price: 30,  category: "home" },
    { id: 5,  name: "Chair",        price: 120, category: "home" },
    { id: 6,  name: "Notebook",     price: 5,   category: "office" },
    { id: 7,  name: "Pen Set",      price: 12,  category: "office" },
    { id: 8,  name: "Backpack",     price: 60,  category: "travel" },
    { id: 9,  name: "Water Bottle", price: 15,  category: "travel" },
    { id: 10, name: "Headphones",   price: 90,  category: "tech" },
    { id: 11, name: "Plant Pot",    price: 18,  category: "home" },
    { id: 12, name: "Stapler",      price: 9,   category: "office" },
];

// task 1
console.log(`Products name ${products.map(x => x.name)}`);

// task 2
//console.log("Product with price under 50",products.filter(x=> x.price<50));
console.table(products.filter(p => p.price < 50)) //

// task 3
const reduceNumber = products.reduce((accumulator, product) => accumulator + product.price,0);
console.log(`Sum of all prices ${reduceNumber}`);

// task 4
console.log("First product with price above 100: ", products.find(x=> x.price>100));

// task 5
console.log("Index of Chair:", products.findIndex(p => p.name === "Chair"));

// task 6
console.table(products.map(p =>{
   const newProdutcs = { id: p.id, name: p.name, price: p.price, category: p.category, priceWithTax: p.price * 1.2 }
   return newProdutcs;
}));

// task 7
console.log(numberOfItems(products));
function numberOfItems(products){
    const totals = {};
    for (const p of products) {
        totals[p.category] = (totals[p.category] || 0) + p.price;
    }
 return totals;
}

// task 7 by using reduce
const totals2 = products.reduce((acc, p) => {     
    acc[p.category] = (acc[p.category] || 0) + p.price;   
    return acc;                                   
}, {});                                           
console.log(totals2);   

// Task 8
let best = products[0];                
for (const p of products) {
    if (p.price > best.price) {
        best = p;                       
    }
}
console.log(best);  

// Task 8 with reduce
const mostExpensive = products.reduce((best, p) => p.price > best.price ? p : best, products[0]);
console.log(mostExpensive);