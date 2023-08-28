const data = require('../data/zoo_data');

const getSchedule = (scheduleTarget) => {
  const filteringBySpecie = data.species.filter((specie) => specie.name === scheduleTarget);
  const daysOfWeek = [];
  filteringBySpecie.forEach((specie) => {
    daysOfWeek.push(...specie.availability);
  });
  return daysOfWeek;
};
console.log(getSchedule('lions'));
module.exports = getSchedule;
