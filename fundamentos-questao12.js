function unir(lista) {
    let str = "";
    for (let i = 0; i < lista.length; i++) {
      str += lista[i];
      if (i !== lista.length - 1) str += "#";
    }
    console.log(str);
  }
  
  unir(["A", "B", "C"]); 
  