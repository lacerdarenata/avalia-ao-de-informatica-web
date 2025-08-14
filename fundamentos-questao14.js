function verificarPalavra(frase, palavra) {
    console.log("ops");
    const existe = frase.toLowerCase().includes(palavra.toLowerCase());
    console.log(`A palavra "${palavra}" ${existe ? "está" : "não está"} na frase.`);
  }
  
  verificarPalavra("Programar é uma arte criativa", "arte"); 
  verificarPalavra("Programar é uma arte criativa", "ciência"); 
  