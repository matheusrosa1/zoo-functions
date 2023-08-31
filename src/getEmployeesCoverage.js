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
const getFirstAndLastNameById = (id) => {
  const filteringEmployeesByID = getEmployeeById(id);
  const arrayOfNameEmployee = filteringEmployeesByID.map((employee) => {
    const nameOfEmployee = `${employee.firstName} ${employee.lastName}`;
    return nameOfEmployee;
  });
  const stringOfNameEmployee = arrayOfNameEmployee.reduce((acc, name) => acc + name, '');
  return stringOfNameEmployee;
};
/* console.log(getFirstAndLastName('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1')); */

const getSpeciesById = (id) => {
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

/* console.log(getSpeciesById('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1'));
 */
/* const getEmployeeByName = (name) => {
  if (data.employees.firstName.includes(name) || data.employees.lastName.includes(name)) {

  }
} */

const getLocationById = (id) => {
  const filteringEmployeesByID = getEmployeeById(id);
  const responsibles = filteringEmployeesByID.map((employee) => employee.responsibleFor);
  const arrayOfIdsResponsibles = responsibles[0];
  const arrayWithLocation = [];
  arrayOfIdsResponsibles.forEach((ids) => {
    const findSpecie = data.species.find((specie) => specie.id === ids);
    if (findSpecie) {
      arrayWithLocation.push(findSpecie.location);
    }
  });
  return arrayWithLocation;
};
/* console.log(getLocationById('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1'));
 */
const getEmployeeByName = (name) => {
  const datas = data.employees;
  const flt = datas.filter((employee) => employee.firstName === name || employee.lastName === name);
  return flt;
};

console.log(getEmployeeByName('Bethea'));

const getFirstAndLastNameByName = (name) => {
  
}

const getEmployeesCoverage = (employee) => { // DEVE RETORNAR UM OBJETO
  const { name, id } = employee;
};

module.exports = getEmployeesCoverage;
