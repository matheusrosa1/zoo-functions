const data = require('../data/zoo_data');

/* {
id: "4b40a139-d4dc-4f09-822d-ec25e819a5ad", // id da pessoa
fullName: "Sharonda Spry", // nome completo: firstName + lastName
species: [ "otters", "frogs" ], // espécies as quais a pessoa é responsável
locations: [ "SE", "SW" ], // Um array contendo todas as localizações das espécies
} */

const getEmployee = (person) => {
  const matchingEmployees = data.employees.filter((employee) =>
    employee.id === person
    || employee.firstName === person
    || employee.lastName === person);
  return matchingEmployees;
};
/* console.log(getEmployee('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1'));
 */
const getFirstAndLastName = (person) => {
  const matchingEmployees = getEmployee(person);
  const arrayOfNameEmployee = matchingEmployees.map((employee) => {
    const nameOfEmployee = `${employee.firstName} ${employee.lastName}`;
    return nameOfEmployee;
  });
  const stringOfNameEmployee = arrayOfNameEmployee.reduce((acc, name) => acc + name, '');
  return stringOfNameEmployee;
};
/* console.log(getFirstAndLastName('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1')); */

const getSpecies = (person) => {
  const matchingEmployees = getEmployee(person);
  const responsibles = matchingEmployees.map((employee) => employee.responsibleFor);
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

const getLocation = (person) => {
  const matchingEmployees = getEmployee(person);
  const responsibles = matchingEmployees.map((employee) => employee.responsibleFor);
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

const getEmployeesCoverage = (person) => { // DEVE RETORNAR UM OBJETO
  const matchingEmployees = getEmployee(person);
  const stringOfNameEmployee = getFirstAndLastName(person);
  const arrayWithNames = getSpecies(person);
  const arrayWithLocation = getLocation(person);
  const object = {
    id: matchingEmployees[0].id,
    fullName: stringOfNameEmployee,
    species: arrayWithNames,
    location: arrayWithLocation,
  };
  return object;
};

console.log(getEmployeesCoverage('c5b83cb3-a451-49e2-ac45-ff3f54fbe7e1'));
module.exports = getEmployeesCoverage;
