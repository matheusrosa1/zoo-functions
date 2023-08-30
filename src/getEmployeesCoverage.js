const data = require('../data/zoo_data');

/* {
id: "4b40a139-d4dc-4f09-822d-ec25e819a5ad", // id da pessoa
fullName: "Sharonda Spry", // nome completo: firstName + lastName
species: [ "otters", "frogs" ], // espécies as quais a pessoa é responsável
locations: [ "SE", "SW" ], // Um array contendo todas as localizações das espécies
} */

const getEmployeeById = (id) => { // Esta retornando o objeto inteiro referente as informações do colaborador
  const filteringEmployeesByID = data.employees.filter((employee) => employee.id === id);
  return filteringEmployeesByID;
};
/* console.log(getEmployeeById('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1'));
 */
const getFirstAndLastName = (id) => {
  const filteringEmployeesByID = getEmployeeById(id);
  const arrayOfNameEmployee = filteringEmployeesByID.map((employee) => {
    const nameOfEmployee = `${employee.firstName} ${employee.lastName}`;
    return nameOfEmployee;
  });
  const stringOfNameEmployee = arrayOfNameEmployee.reduce((acc, name) => acc + name, '');
  return stringOfNameEmployee;
};
/* console.log(getFirstAndLastName('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1')); */

const getSpecie = (id) => {
  const filteringEmployeesByID = getEmployeeById(id);
  const responsibles = filteringEmployeesByID.map((employee) => employee.responsibleFor);
  const arrayOfIdsResponsibles = responsibles[0];
  const arrayWithNames = [];
  arrayOfIdsResponsibles.forEach((ids) => {
    const findSpecie = data.species.find((specie) => specie.id === ids);
    if (findSpecie) {
      arrayWithNames.push(findSpecie.name);
    }
  });
  return arrayWithNames;
};

console.log(getSpecie('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1'));

const getEmployeesCoverage = (name, id) => { // DEVE RETORNAR UM OBJETO
  // seu código aqui
};

module.exports = getEmployeesCoverage;
