describe('Error handling', () => {
  class ValidationErr extends Error {
    constructor(public message: string) {
      super(message);
    }
  }

  const doubleit = (value: number): number => {
    if (value < 0) {
      throw new ValidationErr('value cannot less than 0');
    }
    return value * 2;
  };

  it(' error ', () => {
    try {
      const result = doubleit(-1);
      console.info(result);
    } catch (e) {
      if (e instanceof ValidationErr) {
        console.info(e.message);
      }
    }
  });
});
