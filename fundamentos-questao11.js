function ultimos(lista, n) {
    const inicio = lista.length - n;
    const resultado = lista.slice(inicio);
    console.log(resultado);
  }
  
  ultimos([10, 58, 68, 88, 25, 45], 3); 
  