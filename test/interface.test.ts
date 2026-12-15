describe('interface', () => {
  interface HasName {
    name: string;
  }

  interface CansayHello {
    sayHello(name: string): void;
  }

  class Person implements HasName, CansayHello {
    name: string;

    constructor(name: string) {
      this.name = name;
    }

    sayHello(name: string): void {
      console.info(`hello ${name} nama saya ${this.name}`);
    }
  }

  it('interface', () => {
    const person = new Person('jilong');
    person.sayHello('argus');
  });
});
