function modificar(frase) {
    const palavras = frase.split(" ");
    const resultado = [];
  
    for (let palavra of palavras) {
      resultado.push(palavra.length < 5 ? palavra.toUpperCase() : palavra.toLowerCase());
    }
  
    console.log(resultado.join(" "));
  }
  
  modificar("Hoje é um ótimo DIA para PROGRAMAR");
  