const citrus = ["Lime", "Lemon", "Orange"];
const fruits = ["Apple", "Banana", "Coconut", ...citrus];

fruits.push("Avocado");

console.log(fruits);


const fullNmae={
    fName: "James",
    lName: "Bond"
}

const user={
    ...fullNmae,
    id: 1,
    username: "jamesbond007"
}

console.log(user);