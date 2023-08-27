const handlerElephants = require('../src/handlerElephants');

describe('Testes da função HandlerElephants', () => {
  it('verifica se a função handlerElephants trata-se de uma função', () => {
    expect(typeof handlerElephants).toBe('function');
  });
  it('argumento count retorna uma função', () => {
    expect(handlerElephants('count')).toBe(4);
  });
  it('verifica se quando passado um parametro que não seja string retorna "Parâmetro inválido, é necessário uma string"', () => {
    expect(handlerElephants(1)).toEqual('Parâmetro inválido, é necessário uma string');
  });
  it('vefifica se Para o argumento names deve retornar um array de nomes que possui o nome Jefferson', () => {
    expect(handlerElephants('names')).toContain('Jefferson');
  });
  it('Verifica se o argumento averageAge deve retornar um número próximo a 10.5', () => {
    expect(handlerElephants('averageAge')).toBeCloseTo(10.5, 2);
  });
});
