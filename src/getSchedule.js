const data = require('../data/zoo_data');

const availabilityByName = (scheduleTarget) => {
  const filteringBySpecie = data.species.filter((specie) => specie.name === scheduleTarget);
  const daysOfWeek = [];
  filteringBySpecie.forEach((specie) => {
    daysOfWeek.push(...specie.availability);
  });
  return daysOfWeek;
};

const getNameOfAnimalsByDay = (day) => {
  const array = [];
  data.species.forEach((specie) => {
    if (specie.availability.includes(day)) {
      array.push(specie);
    }
  });
  const namesOfSpecies = array.map((specie) => specie.name);
  return namesOfSpecies;
};

console.log(getNameOfAnimalsByDay('Friday'));

const getSchedule = (scheduleTarget) => {
  const matchingSpecies = data.species.find((specie) => specie.name === scheduleTarget);
  if (matchingSpecies) return availabilityByName(scheduleTarget);
};

// console.log(getSchedule('lions'));
module.exports = getSchedule;
