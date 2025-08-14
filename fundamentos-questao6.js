function maisFrequente(arr) {
    const map = new Map();
    let maxNum, maxCount = 0;
  
    for (let num of arr) {
      let count = map.has(num) ? map.get(num) + 1 : 1;
      map.set(num, count);
      if (count > maxCount) {
        maxCount = count;
        maxNum = num;
      }
    }
  
    console.log(`Mais frequente: ${maxNum}`);
  }
  
  maisFrequente([1, 2, 2, 3, 3, 3, 4]);
  