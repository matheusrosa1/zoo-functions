const data = require('../data/zoo_data');

const getSpecieByRegion = (region) => { // FILTRO DA ESPÉCIES POR REGIÃO POR PARAMETRO, RETORNA UM ARRAY DE OBJETO COM TODAS AS CARACTERÍSTICAS.
  const filteringSpecieByRegion = data.species.filter((specie) => specie.location === region);
  return filteringSpecieByRegion;
};
/* console.log(getSpecieByRegion('NW')); */

const getSPeciesByRegion = (region) => { // ARRAY DAS ESPÉCIES POR REGIÃO
  const filteringSpecieByRegion = getSpecieByRegion(region);
  const speciesByRegion = filteringSpecieByRegion.map((specie) => specie.name);
  return speciesByRegion;
}
console.log(getSPeciesByRegion('NW'));

const getAnimalMap = (options) => {
  // seu código aqui
};

module.exports = getAnimalMap;
