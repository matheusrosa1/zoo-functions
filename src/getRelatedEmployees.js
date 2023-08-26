const data = require('../data/zoo_data');

// Implemente a função getRelatedEmployees para verificar se uma pessoa colaboradora é gerente e quais pessoas ela lidera.

// Considerando a boa prática de dividir o código em partes menores, o arquivo terá duas funções:
// A função isManager será responsável por verificar se uma pessoa colaboradora é gerente:

// Deve retornar true se o id passado for de uma pessoa gerente;
// Deve retornar false se o id passado não for de uma pessoa gerente.
// A função getRelatedEmployees será responsável por retornar as pessoas lideradas pela gerência:

// Utilize a função isManager para verificar se a pessoa é gerente ou não e fazer as seguintes verificações:

// Caso a pessoa seja gerente, retorne um array contendo nome e sobrenome das pessoas colaboradoras gerenciadas por essa pessoa.
// Exemplo de output:

// [ 'Burl Bethea', 'Ola Orloff', 'Emery Elser' ];
// Caso a pessoa não seja gerente, dispare um erro com a mensagem: 'O id inserido não é de uma pessoa colaboradora gerente!'.
// Para lançar o erro, você vai utilizar a função construtora Error da biblioteca padrão do JavaScript.

// Exemplo:

// throw  new  Error('O id inserido não é de uma pessoa colaboradora gerente!');

// const arrayOFManagers = data.employees.map((employee) => ({ id: employee.managers }));
// const arrayOFManagers = data.employees.map((employee) => employee.managers);
// console.log(arrayOFManagers);
const isManager = (id) => {
  const arrayOfManagers = data.employees.map((employee) => employee.managers);
  const managersIds = [];
  arrayOfManagers.forEach((subArray) => {
    managersIds.push(...subArray);
  });
  const verifyIds = managersIds.includes(id);
  return verifyIds;
};
// console.log(isManager('0e7b460e-acf4-4e17-bcb3-ee472265db83'));

const getRelatedEmployees = (managerId) => {
  isManager(managerId);
  if (isManager(managerId) === false) {
    throw new Error('O id inserido não é de uma pessoa colaboradora gerente!');
  }
  const filtering = data.employees.filter((employee) => employee.managers[0] === managerId);
  const relatedEmployees = filtering.map((employee) => {
    const firstAndSondName = `${employee.firstName} ${employee.lastName}`;
    return firstAndSondName;
  });
  return relatedEmployees;
};
// console.log(getRelatedEmployees('0e7b460e-acf4-4e17-bcb3-ee472265db83adada'));
module.exports = { isManager, getRelatedEmployees };
