describe('Generics', () => {
  interface Product {
    id: number;
    name: string;
    price: number;
  }

  interface UserProfile {
    nama: string;
    umur: number;
    aktif: boolean;
  }

  const profilAwal: UserProfile = { nama: 'balmon', umur: 24, aktif: true };

  it('generic function', () => {
    function getFirst<T>(items: T[]): T | undefined {
      return items[0];
    }

    expect(getFirst([])).toBeUndefined();
    expect(getFirst([10, 20, 30])).toBe(10);
  });

  it('generic interface', () => {
    interface PaginatedResponse<T> {
      page: number;
      total: number;
      items: T[];
    }

    function getFirstItem<T>(response: PaginatedResponse<T>): T | undefined {
      return response.items[0];
    }

    const response: PaginatedResponse<Product> = {
      page: 1,
      total: 1,
      items: [{ id: 1, name: 'Kopi', price: 5000 }],
    };

    expect(getFirstItem(response)?.name).toBe('Kopi');
    expect(getFirstItem<Product>({ page: 1, total: 0, items: [] })).toBeUndefined();
  });

  it('constraint with extends', () => {
    function getPrice<T extends { price: number }>(item: T): number {
      return item.price;
    }

    const laptop = { name: 'ThinkPad', price: 8500000, ram: 16 };
    const ongkir = { kurir: 'JNE', price: 15000 };

    expect(getPrice(laptop)).toBe(8500000);
    expect(getPrice(ongkir)).toBe(15000);
  });

  it('constraint with keyof', () => {
    function updateField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
      return { ...obj, [key]: value };
    }

    expect(updateField(profilAwal, 'nama', 'M Balmon').nama).toBe('M Balmon');
    expect(updateField(profilAwal, 'umur', 25).umur).toBe(25);
  });

  it('Partial', () => {
    function updateProfile<T extends object>(obj: T, update: Partial<T>): T {
      return { ...obj, ...update };
    }

    const result = updateProfile(profilAwal, { umur: 28, aktif: false });

    expect(result).toEqual({ nama: 'balmon', umur: 28, aktif: false });
    expect(profilAwal.umur).toBe(24);
  });

  it('default type parameter', () => {
    interface ApiResponse<T = null> {
      success: boolean;
      data: T;
    }

    const deleteResponse: ApiResponse = { success: true, data: null };
    const productResponse: ApiResponse<Product> = {
      success: true,
      data: { id: 1, name: 'Laptop', price: 15000000 },
    };

    expect(deleteResponse.data).toBeNull();
    expect(productResponse.data.name).toBe('Laptop');
  });

  it('generic class', () => {
    class Repository<T extends { id: number }> {
      private items: T[] = [];

      add(item: T): void {
        this.items.push(item);
      }

      findById(id: number): T | undefined {
        return this.items.find((item) => item.id === id);
      }

      getAll(): T[] {
        return [...this.items];
      }
    }

    const repo = new Repository<Product>();
    repo.add({ id: 1, name: 'Laptop', price: 15000000 });
    repo.add({ id: 2, name: 'Mechanical Keyboard', price: 950000 });

    expect(repo.findById(1)?.name).toBe('Laptop');
    expect(repo.findById(999)).toBeUndefined();
    expect(repo.getAll()).toHaveLength(2);
  });

  it('Omit, Record, and mapped type', () => {
    type CreateProduct = Omit<Product, 'id'>;
    type Kategori = 'elektronik' | 'makanan';
    type ProdukPerKategori = Record<Kategori, Product[]>;
    type Touched<T> = { [K in keyof T]: boolean };

    let nextId = 1;
    function createProduct(input: CreateProduct): Product {
      return { ...input, id: nextId++ };
    }

    const laptop = createProduct({ name: 'Laptop', price: 15000000 });
    const roti = createProduct({ name: 'Roti Tawar', price: 18000 });
    const katalog: ProdukPerKategori = { elektronik: [laptop], makanan: [roti] };
    const touched: Touched<CreateProduct> = { name: true, price: false };

    expect(laptop).toEqual({ id: 1, name: 'Laptop', price: 15000000 });
    expect(roti.id).toBe(2);
    expect(katalog.elektronik).toHaveLength(1);
    expect(katalog.makanan[0]?.name).toBe('Roti Tawar');
    expect(touched).toEqual({ name: true, price: false });
  });
});
