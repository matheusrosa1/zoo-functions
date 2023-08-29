const data = require('../data/zoo_data');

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
    if (value2 !== undefined) { // COmparando as chaves dos objetos, se adult === adult então multiplica o tanto de adulto que irá entrar pelo valor do ingresso do adulto
      const result = value1 * value2;
      valuesByGroups.push(result);
    }
  });
  return valuesByGroups.reduce((acc, value) => acc + value, 0); // Retornando o preço total dos ingressos (somando os mesmos)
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
