const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const clearBtn = document.querySelector("#clear-done");

let tasks = JSON.parse(localStorage.getItem("tasks")) ?? [];

form.addEventListener("submit", (event) =>{
    event.preventDefault();
    const text = input.value.trim();
    if (text === "") return;

    tasks.push({ id: Date.now(), text, done: false });
    save()
    render();
    input.value = "";
    input.focus();
    
});

list.addEventListener("click", (event) =>{
        const li = event.target.closest("li");
        if (!li) return;
        const id = Number(li.dataset.id);
      if(event.target.matches(".delete"))
        {tasks = tasks.filter(t => t.id !== id);
        save();
        render();
        return;}

        const task = tasks.find(t => t.id === id);
        task.done = !task.done;
        save();
        render();
});

clearBtn.addEventListener("click", (event)=>{
     tasks = tasks.filter(t => !t.done);
        save();
        render();
})

function render() { 
    list.replaceChildren();
    tasks.forEach(task => { 
        const li = document.createElement("li");
        li.textContent = task.text;
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "✕";
        li.append(deleteBtn);
        list.append(li);
        li.dataset.id = task.id;
        if (task.done) li.classList.add("done");
     })
 }

function save(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

render();