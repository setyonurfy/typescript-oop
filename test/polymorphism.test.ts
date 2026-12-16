describe('Polymorphism', () => {
  class Employee {
    constructor(public name: string) {}
  }

  class Manager extends Employee {}

  class VicePresident extends Manager {}

  const sayHello = (employee: Employee): void => {
    if (employee instanceof VicePresident) {
      const vp = employee as VicePresident;
      console.info(`hello vp ${vp.name}`);
    } else if (employee instanceof Manager) {
      const manager = employee as Manager;
      console.info(`hello manager ${manager.name}`);
    } else {
      console.info(`hello employee ${employee.name}`);
    }
  };

  it('polymorphism', () => {
    let employee: Employee = new Employee('jilong');
    console.info(employee);

    employee = new Manager('jilong');
    console.info(employee);

    employee = new VicePresident('jilong');
    console.info(employee);
  });

  it('method polymorphism', () => {
    sayHello(new Employee('jilong'));
    sayHello(new Manager('saber'));
    sayHello(new VicePresident('miya'));
  });
});
