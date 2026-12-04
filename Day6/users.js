//connect the button
const input = document.querySelector("#username");
const button = document.querySelector("#search");
const result = document.querySelector("#result");
const compare = document.querySelector("#compare");
const input2 = document.querySelector("#username2");

button.addEventListener("click", async () => {
  const name = input.value.trim();
  if (name === "") return;
 
 try{result.textContent = "Loading...";
const user = await getUser(name);
result.replaceChildren(createUserCard(user));
}
catch(error){
    result.textContent = error.message;
}
});

compare.addEventListener("click", async () =>{
    const name1 = input.value.trim();
    const name2 = input2.value.trim();
    if (name1 === "") return;
    if (name2 === "") return;
    try{result.textContent = "Loading...";
const [a, b] = await Promise.all([getUser(name1), getUser(name2)]);
result.replaceChildren(createUserCard(a), createUserCard(b));

}
catch(error){
    result.textContent = error.message;
}
});

//fetch and show the user
async function getUser(name) {
  const response = await fetch(`https://api.github.com/users/${name}`);
  if (!response.ok) {
  throw new Error(`User "${name}" not found (status ${response.status})`);
    }
  return await response.json();
}

function createUserCard(user) {
  const card = document.createElement("div");
  const title = document.createElement("h2");
  title.textContent = user.name ?? user.login;
  const img = document.createElement("img");
  img.src = user.avatar_url;
  img.alt = `${user.login} avatar`;
  img.width = 100;
  const repos = document.createElement("p");
  repos.textContent = `Public repos: ${user.public_repos}`;
  card.append(title, img, repos);
    return card;
}

/*
async function getTwo(a,b) {
    const [first,second] = await Promise.all([getUser(a), getUser(b)]);
    console.log(first.login, second.login);

    
}

getTwo("octocat", "torvalds");*/