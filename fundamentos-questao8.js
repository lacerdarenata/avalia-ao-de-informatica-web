function inverter(frase) {
    let invertida = "";
    for (let i = frase.length - 1; i >= 0; i--) {
      invertida += frase[i];
    }
    console.log(invertida);
  }
  
  inverter("JavaScript é divertido");
  