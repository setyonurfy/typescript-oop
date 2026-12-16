describe('parameter properties', () => {
  class Person {
    constructor(public name: string) {}
  }

  it('param method', () => {
    const person = new Person('balmon');
    console.info(person.name);
  });
});
