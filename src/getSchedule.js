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
  const arrayOfSpecies = [];
  data.species.forEach((specie) => {
    if (specie.availability.includes(day)) {
      arrayOfSpecies.push(specie);
    }
  });
  const arrayWithNames = arrayOfSpecies.map((specie) => specie.name);
  return arrayWithNames;
};

// console.log(getNameOfAnimalsByDay('Friday'));

const getObjectByDay = (day) => {
  const arrayWithNames = getNameOfAnimalsByDay(day);
  const objectPerDay = {
    [day]: {
      officeHour: `Open from ${data.hours[day].open}am until ${data.hours[day].close}`,
      exhibition: arrayWithNames,
    },
  };
  return objectPerDay;
};
//console.log(getObjectByDay('Sunday'));

const getObjetcForAllDays = () => {
  const daysOfWeek = Object.keys(data.hours);
  const objectForAllDays = {};
  daysOfWeek.forEach((day) => {
    objectForAllDays[day] = getObjectByDay(day);
  });
  return objectForAllDays;
};

console.log(getObjetcForAllDays());

const getSchedule = (scheduleTarget) => {
  const matchingSpecies = data.species.find((specie) => specie.name === scheduleTarget);
  if (matchingSpecies) return availabilityByName(scheduleTarget);
  if (scheduleTarget === data.hours[scheduleTarget]) return getObjectByDay();
};

// console.log(getSchedule('lions'));
module.exports = getSchedule;
