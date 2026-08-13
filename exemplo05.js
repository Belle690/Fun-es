function calcularPerimetro(lado1, lado2) {
    let perimetro = 2 * (lado1 + lado2);
    return perimetro
}

let resultado = calcularPerimetro(8, 5);
console.log(`O perimetro do retangulo e ${resultado} cm. `);