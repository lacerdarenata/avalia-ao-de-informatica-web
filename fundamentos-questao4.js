function verificarNumeros(a, b) {
    const set = new Set([a, b, a + b]);
    return set.has(30) || (a === 12 && b === 12);
  }
  
  console.log(verificarNumeros(18, 12)); 
  