function compararNumeros(a, b) {
    const aEhImpar = a % 2 !== 0;
    const bEhImpar = b % 2 !== 0;
  
    if (aEhImpar && !bEhImpar) {
      console.log(`${a} é maior (ímpar tem prioridade)`);
    } else if (!aEhImpar && bEhImpar) {
      console.log(`${b} é maior (ímpar tem prioridade)`);
    } else if (a > b) {
      console.log(`${a} é maior`);
    } else if (b > a) {
      console.log(`${b} é maior`);
    } else {
      console.log("Os dois números são iguais");
    }
  }
  
  compararNumeros(4, 7); 
  compararNumeros(8, 2); 
  compararNumeros(5, 5); 
  