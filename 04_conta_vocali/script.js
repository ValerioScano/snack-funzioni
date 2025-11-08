/* Scrivi una funzione che accetti una stringa e restituisca il numero di vocali contenute al suo interno */

const word = 'javascript';


// Dichiara la funzione qui.

const identifyVowels = (nameToAnalize) => {
    
    // blocco variabili

    let vowels = ["a", "e", "i", "o", "u"];
    let numberOfVowels = 0
    
    // elaborazione / transform 

    for (i = 0; i <= nameToAnalize.length; i++) {
        if (vowels.includes(nameToAnalize.charAt(i))) {
            numberOfVowels ++;
        }
    }
    
    // return/output

    return console.log(`La parola ${nameToAnalize} contiene ${numberOfVowels} vocali)`)
}

// Invoca la funzione qui e stampa il risultato in console

identifyVowels(word)

//Risultato atteso se si passa 'javascript': 3 (a, a, i)