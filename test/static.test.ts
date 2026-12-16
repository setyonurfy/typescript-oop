describe('static', () => {
  class Configuration {
    static NAME: string = 'Typescript OOP';
    static VERSION: number = 1.1;
    static AUTHOR: string = 'TAYO';
  }

  class MathUtil {
    static sum(...values: number[]): number {
      let total = 0;
      for (const value of values) {
        total += value;
      }
      return total;
    }
  }

  it('static', () => {
    console.info(Configuration.NAME);
    console.info(Configuration.VERSION);
    console.info(Configuration.AUTHOR);
  });

  it('static method', () => {
    console.info(MathUtil.sum(1, 2, 3, 4, 5));
  });
});
