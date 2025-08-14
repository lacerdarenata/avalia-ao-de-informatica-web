function somaTamanhos(frase) {
    let soma = 0;
    frase.split(" ").forEach(palavra => soma += palavra.length);
    console.log(`Soma total: ${soma}`);
  }
  
  somaTamanhos("Adoro resolver desafios de lógica");
  