describe('method overriding', () => {
  class Employee {
    name: string;

    constructor(name: string) {
      this.name = name;
    }

    sayHello(name: string): void {
      console.info(`helo ${name} my name is ${this.name}`);
    }
  }

  class Manager extends Employee {
    sayHello(name: string): void {
      super.sayHello(name);
      console.info('im your manager');
    }
  }

  it('m', () => {
    const employee = new Employee('jilong');
    employee.sayHello('miya');
    const manager = new Manager('jilong');
    manager.sayHello('miya');
  });
});
