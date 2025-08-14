function contarVogaisEConsoantes(frase) {
    const vogais = "aeiouáéíóúâêôãõà";
    let v = 0, c = 0;
  
    for (let char of frase.toLowerCase()) {
      if (/[a-záéíóúâêôãõà]/.test(char)) {
        if (vogais.includes(char)) {
          v++;
        } else {
          c++;
        }
      }
    }
  
    return `Vogais: ${v}, Consoantes: ${c}`;
  }
  
  console.log(contarVogaisEConsoantes("Olá, mundo!")); 
  