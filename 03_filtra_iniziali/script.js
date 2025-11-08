/* Scrivi una funzione che accetti un'array di stringhe e una lettera e restituisca un array contenente solo le parole che iniziano con quella lettera */

const names = ["Anna", "Luca", "Marco", "Adele", "Laura", "Alessandra"];


// Dichiara la funzione qui.

const findFirstLetterArray = (inputArray, letterToFind) => {
    let arrayWithLetter = [];
    for (i = 0; i < inputArray.length; i++) {
        if (inputArray[i].charAt(0) == letterToFind) {
            arrayWithLetter.push(inputArray[i])
        }
    }
    return arrayWithLetter
}

// Invoca la funzione qui e stampa il risultato in console

console.log(findFirstLetterArray(names, "L"))

//Risultato atteso se si passa la lettera A: ["Anna", "Adele", "Alessandra"]