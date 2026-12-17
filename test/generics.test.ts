describe('Generics', () => {
  it('generics', () => {
    function getData<T>(items: T[]): T | undefined {
      return items[0];
    }
    expect(getData([])).toBeUndefined();
    expect(getData([10, 20, 30])).toBe(10);
  });

  it('interface generic', () => {
    interface PaginateResponse<T> {
      page: number;
      total: number;
      item: T[];
    }

    interface Product {
      name: string;
      harga: number;
    }

    function getFirstItem<T>(response: PaginateResponse<T>): T | undefined {
      return response.item[0];
    }
    const product: PaginateResponse<Product> = {
      page: 1,
      total: 1,
      item: [{ name: 'kopi', harga: 5000 }],
    };

    const produkName = getFirstItem(product);
    console.info(produkName?.name ?? 'tidak ada product');
  });
  it('constrain generic', () => {
    function getHarga<T extends { harga: number }>(item: T): number {
      return item.harga;
    }

    const laptop = { nama: 'ThinkPad', harga: 8500000, ram: 16 };
    const ongkir = { kurir: 'JNE', harga: 15000 };

    console.info(getHarga(laptop));
    console.info(getHarga(ongkir));
  });

  it(' constrain key of generic', () => {
    interface UserProfile {
      nama: string;
      umur: number;
      aktif: boolean;
    }

    const profilAwal: UserProfile = {
      nama: 'balmon',
      umur: 24,
      aktif: true,
    };

    function updateField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
      return {
        ...obj,
        [key]: value,
      };
    }

    const profilBaru = updateField(profilAwal, 'nama', 'M Balmon');
    const profilUmurBaru = updateField(profilAwal, 'umur', 25);

    console.info(profilBaru);
    console.info(profilUmurBaru);
  });
});
