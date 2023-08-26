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

const countAnimals = (...animal) => {
  const getAnimalsByName = data.species
    .filter(({ name, sex }) => name === animal && sex === animal);
  return data.species.reduce((acc, specie) => {
    if (specie.name === animal) {
      return acc + specie.popularity;
    }
    return acc;
  }, 0);
};

console.log((countAnimals('lions')));

module.exports = countAnimals;

// // PEGA TODAS AS CARTAS DE UM DETERMINADO TIPO
// const getCardsByType = (...cardType) =>  {
//   // FORMA 1
//   // const filterCards = data.cards.filter(({ typeId }) => typeId === cardType);
//   // const mapCards = filterCards.map(({ typeId, name }) => ({typeId, name}));

//   // return mapCards;

//   // FORMA 2
//   return data.cards
//     // .filter(({ typeId }) => cardType.find((type) => type === typeId))
//     .filter(({ typeId }) => cardType.includes(typeId))
//     .map(({ typeId, name }) => ({typeId, name}))
//     .sort((a, b) => a.name.localeCompare(b.name, "en-US", { ignorePunctuation: true }));
}
