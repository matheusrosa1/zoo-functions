const data = require('../data/zoo_data');

const availabilityByName = (scheduleTarget) => {
  const filteringBySpecie = data.species.filter((specie) => specie.name === scheduleTarget);
  const daysOfWeek = [];
  filteringBySpecie.forEach((species) => {
    daysOfWeek.push(...species.availability);
  });
  return daysOfWeek;
};

const getNameOfAnimalsByDay = (scheduleTarget) => {
  const arrayOfSpecies = [];
  data.species.forEach((specie) => {
    if (specie.availability.includes(scheduleTarget)) {
      arrayOfSpecies.push(specie);
    }
  });
  const arrayWithNames = arrayOfSpecies.map((specie) => specie.name);
  return arrayWithNames;
};

// console.log(getNameOfAnimalsByDay('Friday'));

const getObjectByDay = (scheduleTarget) => {
  const hoursOfDays = data.hours[scheduleTarget];
  const arrayWithNames = getNameOfAnimalsByDay(scheduleTarget);
  const objectPerDay = {
    [scheduleTarget]: {
      officeHour: `Open from ${hoursOfDays.open}am until ${hoursOfDays.close}pm`,
      exhibition: arrayWithNames,
    },
  };
  if (scheduleTarget === 'Monday') {
    const objectOfMonday = {
      [scheduleTarget]: {
        officeHour: 'CLOSED',
        exhibition: 'The zoo will be closed!',
      },
    };
    return objectOfMonday;
  }
  return objectPerDay;
};
// console.log(getObjectByDay('Sunday'));

const getObjetcsForAllDays = () => {
  const daysOfWeek = Object.keys(data.hours);
  const objectForAllDays = {};
  daysOfWeek.forEach((day) => {
    if (day === 'Monday') {
      objectForAllDays[day] = {
        officeHour: 'CLOSED',
        exhibition: 'The zoo will be closed!',
      };
    } else {
      objectForAllDays[day] = {
        officeHour: `Open from ${data.hours[day].open}am until ${data.hours[day].close}pm`,
        exhibition: getNameOfAnimalsByDay(day),
      };
    }
  });
  return objectForAllDays;
};

// console.log(getObjetcsForAllDays());

const getSchedule = (scheduleTarget) => {
  const matchingSpecies = data.species.find((specie) => specie.name === scheduleTarget);
  if (matchingSpecies) return availabilityByName(scheduleTarget);
  const matchingDays = Object.keys(data.hours).includes(scheduleTarget);
  if (matchingDays) return getObjectByDay(scheduleTarget);
  if (scheduleTarget === undefined || scheduleTarget === null) {
    return getObjetcsForAllDays();
  }
};

console.log(getSchedule());
module.exports = getSchedule;
