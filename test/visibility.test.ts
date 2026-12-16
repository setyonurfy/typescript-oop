describe('visibility', () => {
  class Counter {
    protected count: number = 0;

    public increment(): void {
      this.count++;
    }

    public getCounter(): number {
      return this.count;
    }
  }

  class DoubleCount extends Counter {
    public increment(): void {
      this.count += 2;
    }
  }

  it('counter private', () => {
    const counter = new Counter();
    counter.increment();
    counter.increment();
    counter.increment();
    console.info(counter.getCounter());
  });
  it('counter protected', () => {
    const counter = new DoubleCount();
    counter.increment();
    counter.increment();
    counter.increment();
    console.info(counter.getCounter());
  });
});
