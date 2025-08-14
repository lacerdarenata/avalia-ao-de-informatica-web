function somaCubos(lista) {
    const soma = lista.map(num => Math.pow(num, 3)).reduce((a, b) => a + b, 0);
    console.log(`Soma dos cubos: ${soma}`);
  }
  
  somaCubos([1, 2, 3, 4]); 
  