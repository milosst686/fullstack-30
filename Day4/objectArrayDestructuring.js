import animals, {useAnimals} from "./destructuringObjectsArrays.js";
import pi, {doublePi,triplePi} from "./exportAndModules.js";
import * as PI from "./exportAndModules.js";
//console.table(animals);

const [cat,dog] = animals;

const {name,sound} = dog;
//Renaming variables
const {name: catName, sound: catSound} = cat;
console.log(name);
console.log (catName);

//adding undefined values
const{age = 2}=cat;
console.log(age);

//Destructuring nested objects

const {name: cateName2, sound: catSound2, feedingRequirements: {food,water}} = cat;
console.log(food);

const [animal, makeSound] = useAnimals(cat);

console.log(animal);
makeSound();

console.log("I tried to import Pi from other script, heres a resault: "+pi);
console.log("I tried to import doublePi function from other script, heres a resault: "+doublePi()+ "and Triple Pi function: "+triplePi());
console.log("Import all at once: "+ PI.doublePi());

console.log(dog.feedingRequirements?.food ?? 1);