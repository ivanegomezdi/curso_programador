const numeros = [1, 2, 3, 10, 5, 6, 7, 8, 9, 11];
let max = 0;
let bar = 0;
while (bar < numeros.length) {
    if (numeros[bar] > max) {
        max = numeros[bar];
    }
    bar++;
}
console.log(`El número máximo es: ${max}`);

//Profe, este último ejercicio me costó un poco, de hecho el VSCode me ayudo a hacerlo.
//Cuando escribí "max" me apareció el código, pero si no fuera por eso no lo hubiera podido hacer.
//Aun asi no entiendo bien como funciona la estructura.