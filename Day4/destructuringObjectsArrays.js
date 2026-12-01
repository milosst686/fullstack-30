const animals = [
    {name: "cat", sound: "meow", feedingRequirements: {
        food: 2,
        water: 3
    }},
    {name: "dog", sound: "woof"},
    {name: "wolf", sound: "auuuu"},
    {name: "Leo", sound: "Roor"},
    {name: "sheep", sound: "beee"},
    {name: "cow", sound: "moo"}
];

function useAnimals(animal){
return[
    animal.name,
    function(){
        console.log(animal.sound);
    }
]
}
export default animals;
export {useAnimals};