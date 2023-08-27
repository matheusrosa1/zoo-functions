const data = require('../data/zoo_data');
// Implemente a função countAnimals que deverá contabilizar a quantidade de espécies de animais residentes no zoológico.

// A função countAnimals é responsável por contar a quantidade de animais que residem no zoológico.

// Retorne a quantidade de animais residentes por espécie caso não seja passado nenhum parâmetro. O retorno deverá ser um objeto cujo o nome de cada espécie é a chave e o total de animais (residentes) dessa espécie é o valor. Por exemplo:
// {
//   lions: 4,
//   // [...]
// }

// Retorne a quantidade de animais residentes no zoológico da espécie passada por parâmetro. Por exemplo:

// ao receber o argumento { species: 'penguins' }, retorna apenas a quantidade (número) de pinguins que residem no zoológico;

// ao passar o argumento { species: 'giraffes', sex: 'female' }, retorna apenas a quantidade (número) de girafas fêmeas que residem no zoológico.

// O que será testado:

// A função countAnimals, caso não receba nenhum parâmetro, deve retornar todas as espécies e a quantidade de residentes de cada uma;

// A função countAnimals, caso receba como parâmetro um objeto com a chave species, deve retornar a quantidade de animais daquela espécie;

// A função countAnimals, caso receba como parâmetro um objeto com as chaves species e sex, deve retornar a quantidade de animais daquela espécie, no sexo selecionado.

const getResidentsCountBySpecies = () => {
  const residentsCount = {};
  data.species.forEach((specie) => {
    residentsCount[specie.name] = specie.residents.length;
  });
  return residentsCount;
};
// Função que retorna os animais residentes por espécie quando o parametro passado pra função é um objeto vazio;

const filterSpeciesByCriteria = (species, sex) => data.species.filter((specie) => {
  if (species && species !== specie.name) return false;
  if (sex && !specie.residents.some((resident) => resident.sex === sex)) return false;
  return true;
});
// Filtra os animais residentes por sexo, caso seja ou não passado esse parâmetros
const countResidentsForSingleSpecies = (filteredSpecies) => filteredSpecies[0].residents.length;

const countResidentsBySpeciesAndSex = (filteredSpecies, sex) => filteredSpecies
  .reduce((acc, specie) => {
    const sexOfResidents = specie.residents.filter((resident) => resident.sex === sex);
    return acc + sexOfResidents.length;
  }, 0);

const countAnimals = (animal) => {
  if (!animal || Object.keys(animal).length === 0) {
    return getResidentsCountBySpecies();
  }

  const { species, sex } = animal;
  const filteredSpecies = filterSpeciesByCriteria(species, sex);

  if (species && !sex) {
    return countResidentsForSingleSpecies(filteredSpecies);
  }

  return countResidentsBySpeciesAndSex(filteredSpecies, sex);
};

console.log((countAnimals({ species: 'penguins' })));

module.exports = countAnimals;
