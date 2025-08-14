const hoje = new Date();
const diaSemana = new Intl.DateTimeFormat('pt-BR', { weekday: 'long' }).format(hoje);
const hora = hoje.toLocaleTimeString('pt-BR');

console.log(`Hoje é: ${diaSemana}.`);
console.log(`A hora atual é: ${hora}`);
