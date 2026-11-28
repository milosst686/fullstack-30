main();

function main()
{
    const aNumber = 4;
    const bNumber =6;
    const nameInput ="mIlOs";
    const text= "A paragraph is a self-contained unit of writing—typically a "+
    "sentence or group of sentences—that develops a single main idea or point. In typography and layout, "+
    "a new paragraph usually begins on a new line, often marked by first-line indentation or vertical spacing.";

    uppercaseCapitalLetterOfName(nameInput);
    swapNumbers(aNumber,bNumber);
    numberOfCharactersInText(text);
}

function uppercaseCapitalLetterOfName(name){
    const firstLetter = name.slice(0,1).toUpperCase();
    const restOfName = name.slice(1).toLowerCase();
    console.log(`Welcome to the lesson ${firstLetter}${restOfName}. Hope you will enjoy it!`);
}

function swapNumbers(a,b){
    const initiala=a;
    const initialb=b;
    const c=a;
    a=b;
    b=c;
    console.log(`You swapped a from ${initiala} to ${a}, and b from ${initialb} to ${b}. Great job!`);
}

function numberOfCharactersInText(text)
{
    const numberOfCharacters=text.length;
    console.log(`You added text with ${numberOfCharacters} characters`);
}