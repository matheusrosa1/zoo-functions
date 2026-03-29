const data = require('../data/zoo_data');

// A funçaõ deverá ENCONTRAR o animais MAIS VELHO da espécie gerenciado por uma pessoa colaboradora

/* A função recebe um parâmetro ID referente à pessoa colaboradora e a partir desse ID:

A função deverá encontrar a pessoa colaboradora que possui o ID passado por parâmetro;

A função deverá encontrar a **primeira espécie** de animal que a pessoa colaboradora é responsável;

A função deverá encontrar o animal mais velho daquela espécie;

A função deverá retornar um array com as informações do animal mais velho daquela espécie. */

/* retornar um array com nome, sexo e idade do animal mais velho dessa espécie. */
const getFirstSpecie = (id) => {
  const specieOfIdParameter = data.employees.filter((employee) => employee.id === id)
    .map((employee) => employee.responsibleFor[0])
    .reduce((acc, employeeId) => acc + employeeId, '');
  return specieOfIdParameter;
};

const getSPecieById = (id) => {
  const specieOfIdParameter = getFirstSpecie(id);
  const searchTheSPecieById = data.species.filter((specie) => specie.id === specieOfIdParameter);
  const arrayWithResidents = [];
  searchTheSPecieById.forEach((specie) => {
    arrayWithResidents.push(...specie.residents);
  });
  return arrayWithResidents;
};

const getOldestFromFirstSpecies = (id) => {
  const arrayWithResidents = getSPecieById(id);
  const oldestAnimal = arrayWithResidents.reduce((acc, resident) => {
    if (acc.age > resident.age) {
      return acc;
    }
    return resident;
  });
  const arrayWithInfosOfOldest = [];
  Object.keys(oldestAnimal).forEach((infos) => {
    arrayWithInfosOfOldest.push(oldestAnimal[infos]);
  });
  return arrayWithInfosOfOldest;
};
// console.log(getOldestFromFirstSpecies('56d43ba3-a5a7-40f6-8dd7-cbb05082383f'));
module.exports = getOldestFromFirstSpecies;
