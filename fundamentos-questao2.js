function areaTriangulo(lados) {
    const s = lados.reduce((a, b) => a + b, 0) / 2;
    const area = Math.sqrt(s * lados.reduce((acc, lado) => acc * (s - lado), 1));
    return area.toFixed(2);
  }
  
  console.log(areaTriangulo([5, 6, 7])); 
  