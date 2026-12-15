describe('getset', () => {
  class Category {
    _name?: string;

    get name(): string {
      if (this._name) {
        return this._name;
      } else {
        return 'empty';
      }
    }

    set name(value: string) {
      if (value !== '') {
        this._name = value;
      }
    }
  }
  it('', () => {
    const category = new Category();
    console.info(category.name);

    category.name = 'food';
    console.info(category.name);

    category.name = '';
    console.info(category.name);

    category.name = 'hp';
    console.info(category.name);

    category.name = '';
    console.info(category.name);
  });
});
