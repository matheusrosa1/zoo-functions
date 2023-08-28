const data = require('../data/zoo_data');
// Calcule o valor total da entrada dos visitantes do zoológico.

// O valor das entradas do zoológico é calculado a partir da faixa etária, onde:

// child: são pessoas menores de 18 anos;

// adult: são pessoas com idade maior ou igual a 18 anos e menor que 50 anos;

// senior: são pessoas com idade maior ou igual a 50 anos.

// Considerando a boa prática de dividir o código em partes menores, o arquivo terá duas funções, chamadas de countEntrants e calculateEntry.

// As duas funções recebem um **array** no seguinte formato:
// const entrants = [
// { name:  'Lara Carvalho', age:  5 },
// { name:  'Frederico Moreira', age:  5 },
// { name:  'Pedro Henrique Carvalho', age:  5 },
// { name:  'Maria Costa', age:  18 },
// { name:  'Núbia Souza', age:  18 },
// { name:  'Carlos Nogueira', age:  50 },
// ];

// A função countEntrants será responsável por calcular a **quantidade de visitantes por faixa etária**:
// Ela recebe um array e deve retornar um objeto. Para isso:

// Realize a soma da quantidade de visitantes por faixa etária;

// Retorne um **objeto** em um formato como esse: { child: 3, adult: 2, senior: 1 }.

// A função **calculateEntry** será responsável por **somar o valor da entrada das pessoas no zoológico**:
// Ela recebe um array e deve retornar a soma total dos valores do ingresso. Para isso:

// Retorne 0 se nenhum parâmetro for passado ou um array vazio;

// Utilize a função countEntrants para ter a quantidade total de pessoas por faixa etária;

// Realize a soma dos valores dos ingressos por faixa etária. Seu retorno deve ser parecido com esse: 187.94.

// O que será testado:

// A função countEntrants:

// Ao receber um array de visitantes, retorna um objeto com a contagem.

//      A função calculateEntry:

// Retorna 0 se nenhum argumento for passado;

// Retorna 0 se um objeto vazio for passado;

// Ao receber um array de pessoas com 3 crianças, 2 pessoas adultas e 1 pessoa mais velha retorna o valor correto;

// Ao receber um array com 1 pessoa adulta retorna o valor correto;

// Ao receber um array com 1 pessoa mais velha retorna o valor correto;

// Ao receber um array com 1 criança retorna o valor correto;

// Ao receber um array com 1 criança e 1 pessoa mais velha retorna o valor correto.

// const definingByAgeGroup = (entrants) => {
//   // const sumAgeChilds = entrants.filter((entrant) => entrant.age < 18)
//   //   .reduce((acc, child) => acc + 1, 0);
//   // const sumAgeAdults = entrants.filter((entrant) => entrant.age >= 18 && entrant.age < 50)
//   //   .reduce((acc, adult) => acc + 1, 0);
//   // const sumAgeSeniors = entrants.filter((entrant) => entrant.age >= 50)
//   //   .reduce((acc, senior) => acc + 1, 0);
//   // const objectOfGroups = {
//   //   child: sumAgeChilds,
//   //   adult: sumAgeAdults,
//   //   senior: sumAgeSeniors,
//   // };
//   // return objectOfGroups;
// };

const countEntrants = (entrants) => {
  const sumAgeChilds = entrants.filter((entrant) => entrant.age < 18)
    .reduce((acc, child) => acc + 1, 0);
  const sumAgeAdults = entrants.filter((entrant) => entrant.age >= 18 && entrant.age < 50)
    .reduce((acc, adult) => acc + 1, 0);
  const sumAgeSeniors = entrants.filter((entrant) => entrant.age >= 50)
    .reduce((acc, senior) => acc + 1, 0);
  const objectOfGroups = {
    child: sumAgeChilds,
    adult: sumAgeAdults,
    senior: sumAgeSeniors,
  };
  return objectOfGroups;
};

const calculateEntry = (entrants) => {
  if (!entrants || entrants.length === 0) return 0;
  const objectOfGroups = countEntrants(entrants);
  const valuesByGroups = [];
  Object.keys(objectOfGroups).forEach((group) => {
    const value1 = objectOfGroups[group];
    const value2 = data.prices[group];
    if (value2 !== undefined) {
      const result = value1 * value2;
      valuesByGroups.push(result);
    }
  });
  return valuesByGroups.reduce((acc, value) => acc + value, 0);
};

console.log(calculateEntry([
  { name: 'Lara Carvalho', age: 5 },
  { name: 'Frederico Moreira', age: 5 },
  { name: 'Pedro Henrique Carvalho', age: 5 },
  { name: 'Maria Costa', age: 18 },
  { name: 'Núbia Souza', age: 18 },
  { name: 'Carlos Nogueira', age: 50 },
]));
module.exports = { calculateEntry, countEntrants };
