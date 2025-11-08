/* Scrivi una funzione che accetti una stringa contenente un nome e restituisca un saluto seguito dal nome fornito. 
Il saluto deve essere :
buongiorno se è mattina (fino alle 13), 
buon pomeriggio se è pomeriggio (fino alle 17) 
e buonasera se è sera (oltre le 17)
*/

const name = 'Mario';


// Dichiara la funzione qui.

const greetSomeone = (inputName) => {
    const localHour = new Date().getHours(); 
    if (localHour < 13) {
       return console.log(`Buongiorno ${inputName}`)
    } else if (localHour < 17) {
        return console.log(`Buon pomeriggio ${inputName}`)
    } else {
        return console.log(`Buonasera ${Mario}`)
    }
}

// Invoca la funzione qui e stampa il risultato in console

greetSomeone("Valerio")

//Risultato atteso se si passa 'Mario' alle 18: // Buonasera Mario.