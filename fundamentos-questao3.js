const conversor = {
    cToF: c => `${(c * 9/5 + 32).toFixed(1)} °F`,
    fToC: f => `${((f - 32) * 5/9).toFixed(1)} °C`
  };
  
  console.log(conversor.cToF(25));
  console.log(conversor.fToC(77));
  