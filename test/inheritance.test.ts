describe('inheritance', () => {
  class Employee {
    name: string;

    constructor(name: string) {
      this.name = name;
    }
  }

  class Manager extends Employee {}
  class Director extends Manager {}

  it('inheritance', () => {
    const employee = new Employee('balmon');
    console.info(employee.name);

    const manager = new Manager('saber');
    console.info(manager.name);

    const director = new Director('jilong');
    console.info(director.name);
  });
});
