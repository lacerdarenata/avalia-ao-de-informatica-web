function formatar(nomeCompleto) {
    const partes = nomeCompleto.split(" ");
    const invertido = partes.reverse();
    const resultado = invertido.map((p, i) => i < invertido.length - 1 ? `${p[0].toUpperCase()}.` : p).join(" ");
    console.log(resultado);
  }
  
  formatar("Alan Mathison Turing"); 
  