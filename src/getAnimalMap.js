const data = require('../data/zoo_data');

const getSpecieByRegion = (region) => { // FILTRO DA ESPÉCIES POR REGIÃO POR PARAMETRO, RETORNA UM ARRAY DE OBJETO COM TODAS AS CARACTERÍSTICAS.
  const filteringSpecieByRegion = data.species.filter((specie) => specie.location === region);
  return filteringSpecieByRegion;
};
/* console.log(getSpecieByRegion('NW')); */

 const getArrayOfSpeciesByRegion = (region) => { // ARRAY DAS ESPÉCIES POR REGIÃO
  const filteringSpecieByRegion = getSpecieByRegion(region);
  const speciesByRegion = filteringSpecieByRegion.map((specie) => specie.name);
  return speciesByRegion;
};
/* console.log(getArrayOfSpeciesByRegion('NW')); */

const getAnimalsName = (region, nameOfSpecie) => {
  const filteringSpecieByRegion = getSpecieByRegion(region);
  const filteringBySpecie = filteringSpecieByRegion.filter((specie) =>
    specie.name === nameOfSpecie);
  const residentsAnimals = filteringBySpecie.map((specie) => specie.residents);
  const concatenedArray = residentsAnimals.reduce((acc, currentArray) => {
    const combinedArray = acc.concat(currentArray);
    return combinedArray;
  }, []);
  const ArrayWithNameOfAnimals = concatenedArray.map((resident) => resident.name);
  return ArrayWithNameOfAnimals;
};
/* console.log(getAnimalsName('NE', 'lions'));
 */
const getNameBySex = (region, nameOfSpecie, sex) => {
  const filteringSpecieByRegion = getSpecieByRegion(region);
  const filteringBySpecie = filteringSpecieByRegion.filter((specie) =>
    specie.name === nameOfSpecie);
  const residentsAnimals = filteringBySpecie.map((specie) => specie.residents);
  const concatenedArray = residentsAnimals.reduce((acc, currentArray) => {
    const combinedArray = acc.concat(currentArray);
    return combinedArray;
  }, []);
  const filteryBySex = concatenedArray.filter((resident) => resident.sex === sex)
    .map((resident) => resident.name);
  return filteryBySex;
};
/* console.log(getNameBySex('NE', 'lions', 'male'));
 */
const getAnimalMap = (options) => {
  const { includeNames = false, sorted = false, sex } = options || {};

  if (!options) {
    const regionsWithSpecies = {
      NE: getArrayOfSpeciesByRegion('NE'),
      NW: getArrayOfSpeciesByRegion('NW'),
      SE: getArrayOfSpeciesByRegion('SE'),
      SW: getArrayOfSpeciesByRegion('SW'),
    };
    return regionsWithSpecies;
  }

  const result = {};

  ['NE', 'NW', 'SE', 'SW'].forEach((region) => {
    let animals = getSpecieByRegion(region);

    if (sex) {
      animals = animals.filter((animal) => {
        const residents = animal.residents.filter((resident) => resident.sex === sex);
        return residents.length > 0;
      });
    }

    if (includeNames) {
      result[region] = animals.map((animal) => {
        const names = animal.residents.map((resident) => resident.name);
        return { [animal.name]: sorted ? names.sort() : names };
      });
    } else {
      result[region] = animals.map((animal) => animal.name);
    }
  });

  return result;
};
console.log(getAnimalMap());
module.exports = getAnimalMap;
