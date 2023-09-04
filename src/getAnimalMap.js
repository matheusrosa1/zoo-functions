const data = require('../data/zoo_data');

const filteringBySex = (region, sex) => data.species.filter((specie) =>
  specie.location === region
  && specie.sex === sex);

const getAnimalsResidentsName = (animal, sorted) => {
  const residentNames = animal.residents.map((resident) => resident.name);
  return sorted ? residentNames.sort() : residentNames;
};

const getAnimalMap = (options = {}) => {
  const { includeNames = false, sorted = false, sex } = options;
  const result = {};

  ['NE', 'NW', 'SE', 'SW'].forEach((region) => {
    let animals = data.species.filter((animal) => animal.location === region);

    if (sex) {
      animals = filteringBySex(region, sex);
    }

    if (includeNames) {
      result[region] = animals.map((animal) => ({
        [animal.name]: getAnimalsResidentsName(animal, sorted),
      }));
    } else {
      result[region] = animals.map((animal) => animal.name);
    }
  });

  return result;
};

console.log(getAnimalMap());
module.exports = getAnimalMap;
