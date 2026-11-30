const player = { name: "Hero", hp: 100, level: 1, inventory: [] };

takeDamage(player,90);
addItem(player, "sword");
addItem(player, "Shield");
addItem(player, "Cape");
console.log(player.inventory);

//Task 1 player object
function takeDamage(player, amount){
     player.hp -=amount;

    if(player.hp<=0)
    {
        console.log("Hero has fallen");
        player.hp = 0;
    }
    else{
        console.log(`Your current HP: ${player.hp}`);
    }
    
}

function addItem(player, item){
    player.inventory.push(item);
}

//Task 2 loot counter
const drops = ["potion", "gold", "sword", "gold", "potion", "gold"];
console.log(mostCommonDrop(drops));
function mostCommonDrop(drops){
    const counts = {};            // empty notebook
    for (const drop of drops) {
    counts[drop] = (counts[drop] || 0) + 1;
    }
    
let topName = "";
let topCount = 0;
for (const name in counts) {
    if (counts[name] > topCount) {
        topCount = counts[name];
        topName = name;
    }
}
console.log(`Most common: ${topName} (${topCount})`);

return counts;

}


// Task 3 enemy list
const enemies = [
    { name: "Goblin", hp: 30 },
    { name: "Orc",    hp: 80 },
    { name: "Slime",  hp: 10 },
];
weakestEnemy(enemies);
function weakestEnemy(enemies)
{
    let weakestEnemyName = enemies[0].name;
    let weakestEnemyHp = enemies[0].hp;
    for(const enemy of enemies)
    {
        if(enemy.hp <= weakestEnemyHp)
           { 
            weakestEnemyHp = enemy.hp;
            weakestEnemyName = enemy.name;
        }
    }
    console.log(`Weakest enemy is ${weakestEnemyName} because it hase ${weakestEnemyHp}hp`);
}