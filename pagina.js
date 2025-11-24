function calcolo(number){

if(number < 1){
    return "input non valido, inserisci un numero intero positivo";
}else if(number > 9999){
    return "numero troppo grande";
}

let lunghezza = String(number).length;

if(lunghezza == 1){
    return `${lunghezza} cifra`;
} else{ return `${lunghezza} cifre`;}


}

console.log(calcolo(33333));
