//The goal. You have a list of expenses and want to know the total, the average, and which category costs the most. It's like a small budget app.

const expenses = [
    { name: "Rent",      amount: 500, category: "housing" },
    { name: "Groceries", amount: 120, category: "food" },
    { name: "Electric",  amount: 80,  category: "housing" },
    { name: "Pizza",     amount: 25,  category: "food" },
    { name: "Bus pass",  amount: 40,  category: "transport" },
    { name: "Fuel",      amount: 60,  category: "transport" },
    { name: "Netflix",   amount: 15,  category: "fun" },
    { name: "Cinema",    amount: 20,  category: "fun" },
];

const totalExpens = totalExpenses(expenses);

averageExpense(totalExpens, expenses);
highestExpense(expenses);
topCategory(expenses);

function totalExpenses(expenses)
{
    let totalExpenses=0;
// FIrst idea
   /*for(let i=0;i<expenses.length; i++)
    {
        ammount = expenses[i].amount;
        totalExpenses = totalExpenses + ammount ;
    }
    console.log(`Your total expenses are ${totalExpenses}`);
*/

// Cleaner and more optimal code
    for (const expense of expenses) {
        totalExpenses += expense.amount ;
    }
    console.log(`Your total expenses are ${totalExpenses}`);
return totalExpenses;
}

function averageExpense(totalExpeense, expenses)
{
    const average = totalExpeense / expenses.length
    console.log(`Average expens is ${average}`);
}

function highestExpense(expenses)
{
    let highestExpens=expenses[0];
   for (const expense of expenses) {
        
        if(expense.amount > highestExpens.amount){
            highestExpens = expense;
        }
    } 
    console.log(`Highest expens is ${highestExpens.name} (${highestExpens.amount})`);
}
function topCategory(expenses) {
    const byCategory = {};
    for (const expense of expenses) {
        byCategory[expense.category] = (byCategory[expense.category] || 0) + expense.amount;
    }
    console.log("List of ordered categories for most expensive to elast expensice:",byCategory);   
}
