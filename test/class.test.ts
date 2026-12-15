describe('Class', () => {
  class Customer {
    constructor() {
      console.info('constructor');
    }
  }

  class Order {}

  it('class', () => {
    const customer = new Customer();
    const order = new Order();
  });

  it('constructor', () => {
    new Customer();
    new Customer();
  });
});
