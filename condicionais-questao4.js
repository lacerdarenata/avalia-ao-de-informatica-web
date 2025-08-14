const alunos = [
    ["Aluno1", [10, 50, 100]],
    ["Aluno2", [55, 78, 90]],
    ["Aluno3", [70, 70, 70]],
    ["Aluno4", [20, 30, 40]],
    ["Aluno5", [90, 85, 95]]
  ];
  
  for (let i = 0; i < alunos.length; i++) {
    const nome = alunos[i][0];
    const notas = alunos[i][1];
    const soma = notas[0] + notas[1] + notas[2];
    const media = soma / 3;
  
    if (media < 70) {
      console.log(`${nome}, média ${media.toFixed(2)}, Reprovado`);
    } else {
      console.log(`${nome}, média ${media.toFixed(2)}, Aprovado`);
    }
  }
  