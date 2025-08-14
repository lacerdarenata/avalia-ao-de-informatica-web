function palavraNaFrase(frase, palavra) {
    return frase.toLowerCase().includes(palavra.toLowerCase());
  }
  
  console.log(palavraNaFrase("Programar é ótimo", "ótimo")); 
  console.log(palavraNaFrase("Gosto de pizza", "hamburguer")); 
  