describe('abstract', () => {
  abstract class Customer {
    readonly id: number;
    abstract name: string;

    constructor(id: number) {
      this.id = id;
    }

    abstract sayHello(name: string): void;
  }

  class RegCustomer extends Customer {
    name: string;

    constructor(id: number, name: string) {
      super(id);
      this.name = name;
    }

    sayHello(name: string): void {
      console.info(`hello ${name}, my name is ${this.name}`);
    }
  }

  it('abstract', () => {
    const cust1 = new RegCustomer(1, 'balmon');
    cust1.sayHello('jilong');
  });
});
