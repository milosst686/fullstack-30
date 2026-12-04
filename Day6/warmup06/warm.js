const list = document.querySelector("#a");
let people = [{ id: 1, name: "Ana" }, { id: 2, name: "Marko" }, { id: 3, name: "Jovan" }];
const peopleList = document.querySelector("#people");

list.addEventListener("click", (event)=>{
    console.log(event.target.tagName);
});

peopleList.addEventListener("click", (event)=>{
    const li = event.target.closest("li");
    if (!li) return;
    const id = Number(li.dataset.id);
    people = people.filter(t => t.id !== id);
    render();
})

const li = document.querySelector(".li");
li.dataset.id = 5;

console.log(typeof li.dataset.id);
console.log(li.dataset.id === 5);
console.log(Number(li.dataset.id) === 5);


function render() { 
    peopleList.replaceChildren();
    people.forEach(l => { 
        const li = document.createElement("li");
        li.textContent = l.name;
        peopleList.append(li);
        li.dataset.id = l.id;
     })
 }

 render();
