describe('opt instance of', () => {
  class Figther {}

  class Assasins {}

  const saber = new Assasins();
  const balmon = new Figther();

  it('typeof', () => {
    console.info(typeof saber);
    console.info(typeof balmon);
  });

  it('instanceof', () => {
    expect(saber instanceof Assasins).toBe(true);
    expect(saber instanceof Figther).toBe(false);

    expect(balmon instanceof Figther).toBe(true);
    expect(balmon instanceof Assasins).toBe(false);
  });
});
