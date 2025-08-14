function maiorEMenor(lista) {
    let maior = lista[0];
    let menor = lista[0];
  
    for (let i = 1; i < lista.length; i++) {
      if (lista[i] > maior) {
        maior = lista[i];
      }
      if (lista[i] < menor) {
        menor = lista[i];
      }
    }
  
    return { maior, menor };
  }
  
  console.log(maiorEMenor([23, 5, 88, 2, 45, 19, 100, 3, 67, 12]));
  