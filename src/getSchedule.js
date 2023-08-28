const data = require('../data/zoo_data');

const availabilityByName = (scheduleTarget) => {
  const filteringBySpecie = data.species.filter((specie) => specie.name === scheduleTarget);
  const daysOfWeek = [];
  filteringBySpecie.forEach((specie) => {
    daysOfWeek.push(...specie.availability);
  });
  return daysOfWeek;
};

const getSchedule = (scheduleTarget) => {
  const matchingSpecies = data.species.find((specie) => specie.name === scheduleTarget);
  if (matchingSpecies) return availabilityByName(scheduleTarget);
};

console.log(getSchedule('lions'));
module.exports = getSchedule;
