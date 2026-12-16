describe('super constructor', () => {
  class Person {
    name: string;

    constructor(name: string) {
      this.name = name;
    }
  }

  class Employee extends Person {
    departement: string;

    constructor(name: string, departement: string) {
      super(name);
      this.departement = departement;
    }
  }

  it('', () => {
    const employee = new Employee('jilong', 'mobile legend');
    console.info(employee.name);
    console.info(employee.departement);
  });
});
