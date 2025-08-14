function maiorPalavra(frase) {
    const palavras = frase.split(/\s+/);
    let maior = palavras[0];
  
    for (let palavra of palavras) {
      if (palavra.length > maior.length) {
        maior = palavra;
      }
    }
  
    return maior;
  }
  
  console.log(maiorPalavra("A criatividade supera o conhecimento técnico"));
  
  