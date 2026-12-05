//Level 1: formatUser
function formatUser(input){
    let message = (`${input.name??input.login} (${input.public_repos} repos)`);
    return message;
}

console.log(formatUser({ login: "ana", name: "Ana K", public_repos: 12 }));
console.log(formatUser({ login: "marko", name: null, public_repos: 3 }));
console.log(formatUser({ login: "mina", name: "", public_repos: 0 }));


//Level 2: array work
let users = [
  { login: "ana", name: "Ana K", public_repos: 12 },
  { login: "marko", name: null, public_repos: 3 },
  { login: "jovan", name: "Jovan P", public_repos: 25 },
  { login: "mina", name: "", public_repos: 0 },
];

//a) Print the formatted strings of users with 10 or more repos
console.log(users.filter(user => user.public_repos >= 10).map(formatUser));

//b) Print the total number of repos with reduce
const totalRepos = users.reduce((acc,currentUser) =>acc+currentUser.public_repos,0);
console.log(totalRepos);

//c) Print the repo count of the login "zoran" with find, ?. and ??, so you get 0 instead of an error when he isn't found.
const zoran = users.find(u => u.login === "zoran");
console.log(zoran?.public_repos ?? 0); 

//d) Make a copy of users where Ana has 99 repos, without changing the original (spread inside a map). Then print users[0].public_repos. Expected: 12.
const updated = users.map(u => u.login === "ana" ? { ...u, public_repos: 99 } : u);
console.log(updated[0].public_repos);   
console.log(users[0].public_repos); 


//3a: render() that empties the list, loops over users, and for each user creates an li with textContent = formatUser(user) and li.dataset.login = user.login
const list = document.querySelector("#user-list");
function render(){
  list.replaceChildren();
  users.forEach(user => { 
        const li = document.createElement("li");
        li.textContent = formatUser(user);
        if (user.starred) li.classList.add("starred");
        list.append(li);
        li.dataset.login = user.login;
     })
}
render();
//3b: one click listener that stars a user
list.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  const login = li.dataset.login;
  users = users.map(u => u.login === login ? { ...u, starred: !u.starred } : u);
  render();
});




