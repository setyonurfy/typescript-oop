describe('properties', () => {
  class Customer {
    readonly id: number;
    name: string;
    age?: number;
    constructor(id: number, name: string) {
      this.id = id;
      this.name = name;
    }

    method(name: string): void {
      console.info(`helo ${name} saya ${this.name}`);
    }
  }

  it('properties', () => {
    const customer = new Customer(1, 'jhon');
    customer.age = 23;

    console.info(customer.id);
    console.info(customer.name);
    console.info(customer.age);
    console.info(customer);
  });

  it('method', () => {
    const customer = new Customer(2, 'saber');

    customer.method('jilong');
  });
});
