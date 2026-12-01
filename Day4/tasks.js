const tasks = [
    { id: 1, title: "Write intro",     done: true,  hours: 2, project: "web",  owner: { name: "Ana" } },
    { id: 2, title: "Fix login",       done: false, hours: 3, project: "web",  owner: { name: "Ben" } },
    { id: 3, title: "Level sketch",    done: true,  hours: 5, project: "game", owner: { name: "Ana" } },
    { id: 4, title: "Playtest",        done: false, hours: 4, project: "game" },
    { id: 5, title: "Monthly report",  done: true,  hours: 1, project: "work", owner: { name: "Ben" } },
    { id: 6, title: "Update docs",     done: false, hours: 2, project: "work" },
    { id: 7, title: "Deploy site",     done: false, hours: 6, project: "web",  owner: { name: "Ana" } },
    { id: 8, title: "Balance enemies", done: true,  hours: 3, project: "game", owner: { name: "Cy" } },
];

//A) filter + reduce (hours of done tasks)
//filter: only the done tasks (4 tasks).
const doneTasks = tasks.filter(task=>task.done === true);

//map: an array of all the hours: [2, 3, 5, 4, 1, 2, 6, 3].
const allHours= tasks.map(x => x.hours);

//reduce: total hours of all tasks. Expected 26.
const totalHoures = tasks.reduce((accumulator, current) => accumulator+current.hours, 0);

//filter then map: hours of the done tasks only: [2, 5, 1, 3].
const hoursOfDoneTasks = doneTasks.map(x =>x.hours);

//filter then reduce: total hours of done tasks. Expected 11.
const totalHoursOfDoneTasks = doneTasks.reduce((acc, currentTask) => acc+currentTask.hours,0);
//console.log(totalHoursOfDoneTasks);

//B) titles with filter + map
//map: all 8 titles.
const allTitles = tasks.map(task => task.title);

//filter: tasks with more than 3 hours (3 tasks).
const moreThanHours = tasks.filter(task => task.hours>3);

//filter: tasks that are not done, using !task.done (4 tasks).
const notDoneTasks = tasks.filter(task => !task.done);

//filter then map: titles of tasks with 4 or more hours: ["Level sketch", "Playtest", "Deploy site"].
const tasksWithMoreThanFourHours = tasks.filter(task => task.hours >= 4);
const titlesOfTasksWith4Houres = tasksWithMoreThanFourHours.map(task => task.title);

//Titles of tasks that are not done: Fix login, Playtest, Update docs, Deploy site.
const titlesOfNotDOne = notDoneTasks.map(task => task.title);

//C) the counter pattern
//With for...of and a plain object, count tasks per project. Expected { web: 3, game: 3, work: 2 }.
const taskPerObject= {};
for(const task of tasks)
{
    taskPerObject[task.project] = (taskPerObject[task.project] || 0) +1;
}
console.log(taskPerObject);


//The same, with reduce starting from {}.
const initialValue = {};
const tskPerObjectReduce=tasks.reduce((acc, currentTask) =>{
   acc[currentTask.project] = (acc[currentTask.project] || 0) + 1;
return acc;
},initialValue);
console.log(tskPerObjectReduce);


//Count done vs open, using a key like task.done ? "done" : "open". Expected { done: 4, open: 4 }.
let taskDone={};
for(const task of tasks) //Mistake i made was setting const tasks in tasks instead  task of tasks
{
    task.done ? (taskDone["done"] = (taskDone["done"] || 0) + 1) : (taskDone["open"] = (taskDone["open"] || 0) + 1);
    
}
console.log(taskDone);


//Hours per project with for...of. Expected { web: 11, game: 12, work: 3 }.
const hoursPerProject= {};
for(const task of tasks)
{
    hoursPerProject[task.project] = (hoursPerProject[task.project] || 0 ) + task.hours;
}
console.log(hoursPerProject);


//Hours per project with reduce (same result).
const startValue = {};
const hoursPerProjectReduce = tasks.reduce((acc, currentTask) =>{
   acc[currentTask.project] = (acc[currentTask.project] || 0) + currentTask.hours;
return acc;
}, startValue);
console.log(hoursPerProjectReduce);

//D) ?. and ??
//Print tasks[0].owner.name. Expected Ana.
console.log(tasks[0].owner.name);


//Try tasks[3].owner.name and read the error message. Then fix it with ?. so it prints undefined.
//console.log(tasks[3].owner.name ); - error Cannot read properties of undefined
console.log(tasks[3]?.owner?.name);

//Add ?? "unassigned" to that. Expected unassigned.
console.log(tasks[3]?.owner?.name ?? "unassigned");

//map: an array of owner names for all 8 tasks. Expected ["Ana","Ben","Ana","unassigned","Ben","unassigned","Ana","Cy"].
const allNames = tasks.map(task => task?.owner?.name ?? "unassigned" );
console.log(allNames);

//Count tasks per owner name, including "unassigned". Expected { Ana: 3, Ben: 2, unassigned: 2, Cy: 1 }.
const taskPerName= {};
for(const task of tasks)
{
    const ownerName = task.owner?.name ?? "unassigned";
    taskPerName[ownerName] = (taskPerName[ownerName] || 0) + 1;
}
console.log(taskPerName);


//E) spread (never change tasks itself)
//Make moreTasks = [...tasks, { id: 9, title: "Retro", done: false, hours: 1, project: "work" }]. Expect 9 items, and tasks still has 8.
const moreTasks = [...tasks, { id: 9, title: "Retro", done: false, hours: 1, project: "work" }];
console.table(moreTasks);

