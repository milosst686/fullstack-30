console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
console.log("E")

const id = setTimeout(() => console.log("ring!"), 2000);
clearTimeout(id); 