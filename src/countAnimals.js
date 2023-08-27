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

const countAnimals = (animal) => {
  if (!animal || Object.keys(animal).length === 0) {
    const residentsCount = {};
    data.species.forEach((specie) => {
      residentsCount[specie.name] = specie.residents.length; // Adicionando o número dos animais por espécie quando o parametro animal não é aplicado
    });
    return residentsCount;
  }
  const { species, sex } = animal; // desustruturação de objeto, declarando os dois parametros (objeto) que serão passados na função e verificados. (species = nome das especies)
  const filteredSpecies = data.species.filter((specie) => {
    if (species && species !== specie.name) {
      return false; // Se species é declarado, porém a mesma não se encontra em species.names retorna false;
    }
    if (sex && !specie.residents.some((resident) => resident.sex === sex)) {
      return false; // Se sex foi declado porém a mesma não se encontra no array residentes, retorna false;
    }
    return true;
  });
  if (species && !sex) {
    return filteredSpecies[0].residents.length; // Se a variavel nome da especie for declada e o sex não o retorno será o tamanho do residentes, que é o tamanho da população de animais por espécie
  }
  return filteredSpecies.reduce((acc, specie) => {
    const sexOfResidents = filteredSpecies.filter((resident) => resident.sex === sex);
    return acc + sexOfResidents.length;
  }, 0)
};

console.log((countAnimals({ species: 'penguins' })));

module.exports = countAnimals;

