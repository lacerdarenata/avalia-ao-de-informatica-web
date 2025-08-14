function checarIntervalo(a, b, c) {
    const fora = [a, b, c].some(n => n < 50 || n > 99);
    console.log(fora ? "Erro" : "Sucesso");
  }
  
  checarIntervalo(60, 55, 90); 
  checarIntervalo(49, 60, 90); 
  