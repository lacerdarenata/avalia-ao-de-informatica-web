function ordenarListaNumerica(lista) {
    const ordenada = [...lista].sort((a, b) => a - b);
    console.log(`Lista ordenada: [${ordenada.join(", ")}]`);
  }
  
  ordenarListaNumerica([42, 5, 29, 18, 100, 1]);
  