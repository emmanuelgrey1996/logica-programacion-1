// Pedimos 3 números al usuario y los convertimos a Number
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

// Verificamos que sean números válidos
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.log("Por favor ingresa solo números.");
} else {
    // Guardamos en un arreglo
    let numeros = [num1, num2, num3];

    // Caso: si todos son iguales
    if (num1 === num2 && num2 === num3) {
        console.log("Todos los números son iguales:", numeros);
    } else {
        // Ordenar de mayor a menor
        let mayorAMenor = [...numeros].sort((a, b) => b - a);

        // Ordenar de menor a mayor
        let menorAMayor = [...numeros].sort((a, b) => a - b);

        console.log("De mayor a menor:", mayorAMenor.join(", "));
        console.log("De menor a mayor:", menorAMayor.join(", "));
    }
}
