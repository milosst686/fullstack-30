const hero = { name: "Hero", hp: 100 };
console.log(hero.name);        // This prints Hero
console.log(hero["hp"]);       // This prints error/object
hero.hp = 80;
hero.level = 2;
console.log(hero);             //  This prints {Hero,80,2}
console.log(hero.mana);        // This print obj?
const key = "hp";
console.log(hero[key]);        //  This prints key:0 
console.log(hero.key);         // This prints hp

const counts = {};
const word = "mississippi";
for (const letter of word) {
    /*if (counts[letter] === undefined) {
        counts[letter] = 0;
    }
    counts[letter] = counts[letter] + 1;*/
    
    //same code shorter version:
    counts[letter] = (counts[letter] || 0) + 1;
}
console.log(counts);